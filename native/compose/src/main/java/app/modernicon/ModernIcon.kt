package app.modernicon

import android.content.res.AssetManager
import android.graphics.Matrix
import android.graphics.Paint
import android.graphics.Path
import android.graphics.PorterDuff
import android.graphics.PorterDuffXfermode
import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.LinearEasing
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.size
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.produceState
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.drawscope.drawIntoCanvas
import androidx.compose.ui.graphics.nativeCanvas
import androidx.compose.ui.graphics.toArgb
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.selected
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.core.graphics.PathParser
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import org.json.JSONArray
import org.json.JSONObject

enum class IconVariant { Outline, Filled }

private class Shape(json: JSONObject) {
    val path: Path = requireNotNull(PathParser.createPathFromPathData(json.getString("d")))
    val fill = json.getBoolean("fill")
    val stroke = json.getDouble("stroke").toFloat()
}

private class Frame(private val values: JSONArray) {
    private fun number(i: Int) = values.getDouble(i).toFloat()
    val matrix = Matrix().apply {
        setValues(floatArrayOf(number(0), number(2), number(4),
            number(1), number(3), number(5), 0f, 0f, 1f))
    }
    val opacity = number(6)
}

private class Layer(json: JSONObject) {
    val cut = json.getBoolean("cut")
    val shapes = json.getJSONArray("shapes").let { list ->
        List(list.length()) { Shape(list.getJSONObject(it)) }
    }
    val frames = json.getJSONArray("frames").let { list ->
        List(list.length()) { Frame(list.getJSONArray(it)) }
    }
}

private class Glyph(private val json: JSONObject) {
    val duration = json.getInt("ms")
    private fun layers(key: String) = json.getJSONArray(key).let { list ->
        List(list.length()) { Layer(list.getJSONObject(it)) }
    }
    val outline = layers("outline")
    val filled = layers("filled")
}

private object Catalog {
    private var source: JSONObject? = null
    private val parsed = mutableMapOf<String, Glyph>()

    @Synchronized fun load(assets: AssetManager, name: String): Glyph {
        val data = source ?: assets.open("modern_icon/icons.json").bufferedReader().use {
            JSONObject(it.readText()).also { json -> source = json }
        }
        return parsed.getOrPut(name) { Glyph(data.getJSONObject(name)) }
    }
}

@Composable
fun ModernIcon(
    name: String,
    modifier: Modifier = Modifier,
    size: Dp = 24.dp,
    color: Color = Color.Black,
    strokeWidth: Float = 1.25f,
    variant: IconVariant = IconVariant.Outline,
    active: Boolean = false,
    label: String = name,
    reducedMotion: Boolean = false,
    onClick: (() -> Unit)? = null,
) {
    val assets = LocalContext.current.assets
    val glyph by produceState<Glyph?>(null, name) {
        value = null
        value = withContext(Dispatchers.Default) { Catalog.load(assets, name.lowercase()) }
    }
    var replay by remember(name) { mutableIntStateOf(0) }
    val progress = remember(name) { Animatable(0f) }
    val icon = glyph
    LaunchedEffect(replay, icon, reducedMotion) {
        progress.snapTo(0f)
        if (icon != null && replay > 0 && !reducedMotion) {
            progress.animateTo(1f, tween(icon.duration, easing = LinearEasing))
        }
    }
    val control = if (onClick == null) modifier else modifier.semantics {
        contentDescription = label
        selected = active
    }.clickable(role = Role.Button) {
        replay++
        onClick()
    }
    val paint = remember { Paint(Paint.ANTI_ALIAS_FLAG).apply {
        strokeCap = Paint.Cap.ROUND
        strokeJoin = Paint.Join.ROUND
    } }
    val erase = remember { PorterDuffXfermode(PorterDuff.Mode.DST_OUT) }
    Canvas(control.size(size)) {
        if (icon == null) return@Canvas
        val layers = if (active || variant == IconVariant.Filled) icon.filled else icon.outline
        val t = progress.value
        drawIntoCanvas { target ->
            val canvas = target.nativeCanvas
            val saved = canvas.saveLayer(null, null)
            canvas.scale(this.size.width / 24f, this.size.height / 24f)
            for (layer in layers) {
                val frames = layer.frames
                val frame = if (frames.size == 1 || t <= 0f || t >= 1f) frames.first()
                    else frames[1 + (t * (frames.size - 2)).toInt()]
                canvas.save()
                canvas.concat(frame.matrix)
                paint.xfermode = if (layer.cut) erase else null
                paint.color = if (layer.cut) android.graphics.Color.BLACK else color.toArgb()
                paint.alpha = (paint.alpha * frame.opacity).toInt()
                for (shape in layer.shapes) {
                    if (shape.fill) {
                        paint.style = Paint.Style.FILL
                        canvas.drawPath(shape.path, paint)
                    }
                    if (shape.stroke > 0 && strokeWidth > 0) {
                        paint.style = Paint.Style.STROKE
                        paint.strokeWidth = strokeWidth * shape.stroke
                        canvas.drawPath(shape.path, paint)
                    }
                }
                canvas.restore()
            }
            canvas.restoreToCount(saved)
        }
    }
}
