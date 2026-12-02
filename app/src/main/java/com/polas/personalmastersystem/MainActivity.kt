package com.polas.personalmastersystem

import android.annotation.SuppressLint
import android.app.Activity
import android.app.NotificationChannel
import android.app.NotificationManager
import android.content.Intent
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.Environment
import android.speech.RecognizerIntent
import android.util.Base64
import android.view.WindowManager
import android.webkit.JavascriptInterface
import android.webkit.WebChromeClient
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.activity.result.contract.ActivityResultContracts
import androidx.appcompat.app.AppCompatActivity
import androidx.core.app.NotificationCompat
import java.io.BufferedReader
import java.io.File
import java.io.InputStreamReader
import java.io.OutputStreamWriter
import java.net.HttpURLConnection
import java.net.URL
import java.nio.charset.StandardCharsets
import java.security.MessageDigest
import javax.crypto.Cipher
import javax.crypto.spec.IvParameterSpec
import javax.crypto.spec.SecretKeySpec

class MainActivity : AppCompatActivity() {

    private lateinit var webView: WebView
    private var activeVoiceCallback: String? = null

    private val voiceLauncher =
        registerForActivityResult(ActivityResultContracts.StartActivityForResult()) { result ->
            val spoken = if (result.resultCode == Activity.RESULT_OK) {
                result.data?.getStringArrayListExtra(RecognizerIntent.EXTRA_RESULTS)?.firstOrNull() ?: ""
            } else {
                ""
            }
            val cb = activeVoiceCallback
            activeVoiceCallback = null
            if (!cb.isNullOrBlank()) {
                val safe = spoken.replace("\\", "\\\\").replace("'", "\\'").replace("\n", " ")
                runOnUiThread {
                    webView.evaluateJavascript("if(window.ULOS && ULOS.bridge){ULOS.bridge.onVoiceResult('$cb','$safe');}", null)
                }
            }
        }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        createNotificationChannel()

        webView = WebView(this)
        setContentView(webView)

        val settings = webView.settings
        settings.javaScriptEnabled = true
        settings.domStorageEnabled = true
        settings.databaseEnabled = true
        settings.allowFileAccess = true
        settings.mixedContentMode = WebSettings.MIXED_CONTENT_ALWAYS_ALLOW

        webView.webChromeClient = WebChromeClient()
        webView.webViewClient = WebViewClient()
        webView.addJavascriptInterface(AndroidBridge(), "AndroidBackup")
        webView.loadUrl("file:///android_asset/index.html")
    }

    private fun createNotificationChannel() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val channel = NotificationChannel(
                "ulos_alerts",
                "Ultimate Life OS Alerts",
                NotificationManager.IMPORTANCE_HIGH
            )
            val manager = getSystemService(NotificationManager::class.java)
            manager.createNotificationChannel(channel)
        }
    }

    private fun evalJs(jsCode: String) {
        runOnUiThread {
            webView.evaluateJavascript(jsCode, null)
        }
    }

    private fun jsonEscape(value: String): String {
        return buildString {
            append('"')
            for (ch in value) {
                when (ch) {
                    '\\' -> append("\\\\")
                    '"' -> append("\\\"")
                    '\n' -> append("\\n")
                    '\r' -> append("\\r")
                    '\t' -> append("\\t")
                    else -> append(ch)
                }
            }
            append('"')
        }
    }

    inner class AndroidBridge {

        @JavascriptInterface
        fun saveBackup(content: String, fileName: String): String {
            return try {
                val dir = getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS) ?: filesDir
                if (!dir.exists()) dir.mkdirs()
                val outFile = File(dir, fileName)
                outFile.writeText(content, Charsets.UTF_8)
                outFile.absolutePath
            } catch (e: Exception) {
                ""
            }
        }

        @JavascriptInterface
        fun encryptBackup(plainText: String, password: String): String {
            return try {
                val digest = MessageDigest.getInstance("SHA-256").digest(password.toByteArray(Charsets.UTF_8))
                val keySpec = SecretKeySpec(digest, "AES")
                val iv = ByteArray(16)
                System.arraycopy(digest, 0, iv, 0, 16)
                val cipher = Cipher.getInstance("AES/CBC/PKCS5Padding")
                cipher.init(Cipher.ENCRYPT_MODE, keySpec, IvParameterSpec(iv))
                val encBytes = cipher.doFinal(plainText.toByteArray(Charsets.UTF_8))
                Base64.encodeToString(encBytes, Base64.NO_WRAP)
            } catch (e: Exception) {
                ""
            }
        }

        @JavascriptInterface
        fun decryptBackup(cipherBase64: String, password: String): String {
            return try {
                val digest = MessageDigest.getInstance("SHA-256").digest(password.toByteArray(Charsets.UTF_8))
                val keySpec = SecretKeySpec(digest, "AES")
                val iv = ByteArray(16)
                System.arraycopy(digest, 0, iv, 0, 16)
                val cipher = Cipher.getInstance("AES/CBC/PKCS5Padding")
                cipher.init(Cipher.DECRYPT_MODE, keySpec, IvParameterSpec(iv))
                val decBytes = cipher.doFinal(Base64.decode(cipherBase64.trim(), Base64.NO_WRAP))
                String(decBytes, Charsets.UTF_8)
            } catch (e: Exception) {
                "__DECRYPT_ERROR__"
            }
        }

        @JavascriptInterface
        fun askGemini(apiKey: String, model: String, systemPrompt: String, userPrompt: String, cbId: String) {
            Thread {
                try {
                    val endpoint = "https://generativelanguage.googleapis.com/v1beta/models/$model:generateContent?key=$apiKey"
                    val url = URL(endpoint)
                    val conn = (url.openConnection() as HttpURLConnection).apply {
                        requestMethod = "POST"
                        connectTimeout = 20000
                        readTimeout = 25000
                        doOutput = true
                        setRequestProperty("Content-Type", "application/json; charset=UTF-8")
                    }
                    val body = """
                        {
                          "systemInstruction": { "parts": [{ "text": ${jsonEscape(systemPrompt)} }] },
                          "contents": [{ "parts": [{ "text": ${jsonEscape(userPrompt)} }] }]
                        }
                    """.trimIndent()
                    OutputStreamWriter(conn.outputStream, StandardCharsets.UTF_8).use {
                        it.write(body)
                        it.flush()
                    }
                    val code = conn.responseCode
                    val stream = if (code in 200..299) conn.inputStream else conn.errorStream
                    val text = BufferedReader(InputStreamReader(stream, Charsets.UTF_8)).use { it.readText() }
                    val payload = if (code in 200..299) {
                        """{"ok":true,"raw":${jsonEscape(text)}}"""
                    } else {
                        """{"ok":false,"error":${jsonEscape("HTTP $code: $text")}}"""
                    }
                    evalJs("if(window.ULOS && ULOS.bridge){ULOS.bridge.onGeminiResponse('$cbId',${jsonEscape(payload)});}")
                } catch (e: Exception) {
                    val payload = """{"ok":false,"error":${jsonEscape(e.message ?: "Network error")}}"""
                    evalJs("if(window.ULOS && ULOS.bridge){ULOS.bridge.onGeminiResponse('$cbId',${jsonEscape(payload)});}")
                }
            }.start()
        }

        @JavascriptInterface
        fun cloudSync(cloudUrl: String, token: String, action: String, payloadJson: String, cbId: String) {
            Thread {
                try {
                    val url = URL(cloudUrl)
                    val conn = (url.openConnection() as HttpURLConnection).apply {
                        requestMethod = "POST"
                        connectTimeout = 20000
                        readTimeout = 25000
                        doOutput = true
                        setRequestProperty("Content-Type", "application/json; charset=UTF-8")
                    }
                    val body = """{"token":${jsonEscape(token)},"action":${jsonEscape(action)},"payload":${if (payloadJson.isBlank()) "null" else payloadJson}}"""
                    OutputStreamWriter(conn.outputStream, StandardCharsets.UTF_8).use {
                        it.write(body)
                        it.flush()
                    }
                    val code = conn.responseCode
                    val stream = if (code in 200..299) conn.inputStream else conn.errorStream
                    val resp = BufferedReader(InputStreamReader(stream, Charsets.UTF_8)).use { it.readText() }
                    val finalJson = if (code in 200..299) resp else """{"ok":false,"error":${jsonEscape("HTTP $code: $resp")}}"""
                    evalJs("if(window.ULOS && ULOS.bridge){ULOS.bridge.cloudSyncResult('$cbId',${jsonEscape(finalJson)});}")
                } catch (e: Exception) {
                    val errJson = """{"ok":false,"error":${jsonEscape(e.message ?: "Sync failed")}}"""
                    evalJs("if(window.ULOS && ULOS.bridge){ULOS.bridge.cloudSyncResult('$cbId',${jsonEscape(errJson)});}")
                }
            }.start()
        }

        @JavascriptInterface
        fun openGoogleApp(appKey: String, extraText: String) {
            val uriStr = when (appKey.lowercase()) {
                "gemini" -> "https://gemini.google.com"
                "gmail" -> "mailto:?subject=Ultimate%20Life%20OS%20Report&body=${Uri.encode(extraText)}"
                "drive" -> "https://drive.google.com"
                "calendar" -> "https://calendar.google.com"
                "sheets" -> "https://sheets.google.com"
                "docs" -> "https://docs.google.com"
                "keep" -> "https://keep.google.com"
                "maps" -> "https://www.google.com/maps/search/?api=1&query=${Uri.encode(if (extraText.isBlank()) "Shafipur Gazipur" else extraText)}"
                else -> if (extraText.startsWith("http")) extraText else "https://www.google.com"
            }
            runOnUiThread {
                try {
                    startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(uriStr)))
                } catch (_: Exception) { }
            }
        }

        @JavascriptInterface
        fun startVoiceInput(lang: String, cbId: String) {
            activeVoiceCallback = cbId
            runOnUiThread {
                try {
                    val intent = Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH).apply {
                        putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM)
                        putExtra(RecognizerIntent.EXTRA_LANGUAGE, if (lang == "en") "en-US" else "bn-BD")
                    }
                    voiceLauncher.launch(intent)
                } catch (_: Exception) {
                    activeVoiceCallback = null
                    evalJs("if(window.ULOS && ULOS.bridge){ULOS.bridge.onVoiceResult('$cbId','');}")
                }
            }
        }

        @JavascriptInterface
        fun showNotification(title: String, message: String) {
            runOnUiThread {
                try {
                    val builder = NotificationCompat.Builder(this@MainActivity, "ulos_alerts")
                        .setSmallIcon(android.R.drawable.ic_dialog_info)
                        .setContentTitle(title)
                        .setContentText(message)
                        .setStyle(NotificationCompat.BigTextStyle().bigText(message))
                        .setPriority(NotificationCompat.PRIORITY_HIGH)
                        .setAutoCancel(true)
                    val manager = getSystemService(NotificationManager::class.java)
                    manager.notify((System.currentTimeMillis() % 100000).toInt(), builder.build())
                } catch (_: Exception) { }
            }
        }

        @JavascriptInterface
        fun setPrivacyMode(enabled: Boolean) {
            runOnUiThread {
                if (enabled) {
                    window.setFlags(WindowManager.LayoutParams.FLAG_SECURE, WindowManager.LayoutParams.FLAG_SECURE)
                } else {
                    window.clearFlags(WindowManager.LayoutParams.FLAG_SECURE)
                }
            }
        }

        @JavascriptInterface
        fun checkAppUpdate(repoSlug: String, cbId: String) {
            Thread {
                try {
                    val url = URL("https://api.github.com/repos/$repoSlug/releases/latest")
                    val conn = (url.openConnection() as HttpURLConnection).apply {
                        requestMethod = "GET"
                        connectTimeout = 15000
                        readTimeout = 15000
                        setRequestProperty("Accept", "application/vnd.github+json")
                    }
                    val code = conn.responseCode
                    val stream = if (code in 200..299) conn.inputStream else conn.errorStream
                    val raw = BufferedReader(InputStreamReader(stream, Charsets.UTF_8)).use { it.readText() }
                    val payload = if (code in 200..299) {
                        """{"ok":true,"raw":${jsonEscape(raw)}}"""
                    } else {
                        """{"ok":false,"error":${jsonEscape("HTTP $code")}}"""
                    }
                    evalJs("if(window.ULOS && ULOS.bridge){ULOS.bridge.onUpdateCheck('$cbId',${jsonEscape(payload)});}")
                } catch (e: Exception) {
                    val payload = """{"ok":false,"error":${jsonEscape(e.message ?: "Update error")}}"""
                    evalJs("if(window.ULOS && ULOS.bridge){ULOS.bridge.onUpdateCheck('$cbId',${jsonEscape(payload)});}")
                }
            }.start()
        }
    }
}
