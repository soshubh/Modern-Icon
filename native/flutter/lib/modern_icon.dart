import 'dart:convert';
import 'dart:typed_data';
import 'dart:math' show pi;
import 'package:flutter/services.dart';
import 'package:flutter/widgets.dart';
import 'package:path_drawing/path_drawing.dart';

enum ModernIconVariant { outline, filled }

enum ModernIconStatus { loading, success, error }

typedef _Json = Map<String, dynamic>;

class ModernIcon extends StatefulWidget {
  const ModernIcon(this.name, {super.key, this.size = 24, this.color,
    this.strokeWidth = 1.25, this.active = false, this.onTap, this.label,
    this.status, this.disabled = false,
    this.successColor = const Color(0xff22c55e),
    this.errorColor = const Color(0xffef4444),
    this.variant = ModernIconVariant.outline});

  final String name;
  final double size, strokeWidth;
  final Color? color;
  final bool active;
  final ModernIconStatus? status;
  final bool disabled;
  final Color successColor, errorColor;
  final ModernIconVariant variant;
  final VoidCallback? onTap;
  final String? label;

  @override
  State<ModernIcon> createState() => _ModernIconState();
}

class _ModernIconState extends State<ModernIcon> with SingleTickerProviderStateMixin {
  static final Future<_Json> catalog = rootBundle
      .load('packages/modern_icon/assets/icons.json')
      .then((data) => jsonDecode(utf8.decode(data.buffer.asUint8List(data.offsetInBytes, data.lengthInBytes))) as _Json);
  late final AnimationController controller = AnimationController(vsync: this);

  @override
  void dispose() {
    controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final reduce = MediaQuery.maybeOf(context)?.disableAnimations ?? false;
    final color = switch (widget.status) {
      ModernIconStatus.success => widget.successColor,
      ModernIconStatus.error => widget.errorColor,
      _ => widget.color ?? IconTheme.of(context).color ?? const Color(0xff000000),
    };
    final loading = widget.status == ModernIconStatus.loading;
    final enabled = !widget.disabled && !loading;
    return SizedBox.square(
      dimension: widget.size,
      child: FutureBuilder<_Json>(
        future: catalog,
        builder: (context, snapshot) {
          if (snapshot.hasError) throw snapshot.error!;
          if (!snapshot.hasData) return const SizedBox.shrink();
          final icon = snapshot.data![widget.name.toLowerCase()] as _Json?;
          if (icon == null) throw ArgumentError('Unknown icon: ${widget.name}');
          final filled = widget.active || widget.variant == ModernIconVariant.filled;
          final drawing = loading
              ? _LoadingRing(color, widget.strokeWidth, reduce)
              : CustomPaint(painter: _IconPainter(
                  icon[filled ? 'filled' : 'outline'], color, widget.strokeWidth, controller, reduce));
          final child = widget.disabled
              ? Opacity(opacity: 0.5, child: drawing)
              : drawing;
          if (widget.onTap == null && widget.label == null && widget.status == null) {
            return child;
          }
          return Semantics(
            button: widget.onTap != null,
            enabled: widget.onTap == null ? null : enabled,
            selected: widget.active, label: widget.label ?? widget.name,
            value: widget.status?.name,
            liveRegion: widget.status != null,
            child: GestureDetector(
              behavior: HitTestBehavior.opaque,
              onTap: !enabled || widget.onTap == null ? null : () {
                if (!reduce) {
                  controller.duration = Duration(milliseconds: icon['ms']);
                  controller.forward(from: 0);
                }
                widget.onTap!();
              },
              child: SizedBox.expand(child: child),
            ),
          );
        },
      ),
    );
  }
}

class _LoadingRing extends StatefulWidget {
  const _LoadingRing(this.color, this.strokeWidth, this.reduce);

  final Color color;
  final double strokeWidth;
  final bool reduce;

  @override
  State<_LoadingRing> createState() => _LoadingRingState();
}

class _LoadingRingState extends State<_LoadingRing> with SingleTickerProviderStateMixin {
  late final AnimationController turns = AnimationController(
    vsync: this, duration: const Duration(seconds: 1),
  );

  @override
  void initState() {
    super.initState();
    if (!widget.reduce) turns.repeat();
  }

  @override
  void didUpdateWidget(_LoadingRing oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.reduce == widget.reduce) return;
    if (widget.reduce) {
      turns.reset();
    } else {
      turns.repeat();
    }
  }

  @override
  void dispose() {
    turns.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => RotationTransition(
    turns: turns,
    child: CustomPaint(painter: _RingPainter(widget.color, widget.strokeWidth)),
  );
}

class _RingPainter extends CustomPainter {
  const _RingPainter(this.color, this.strokeWidth);

  final Color color;
  final double strokeWidth;

  @override
  void paint(Canvas canvas, Size size) {
    final paint = Paint()
      ..color = color
      ..style = PaintingStyle.stroke
      ..strokeWidth = strokeWidth * size.shortestSide / 24
      ..strokeCap = StrokeCap.round;
    final bounds = (Offset.zero & size).deflate(size.shortestSide / 8);
    canvas.drawArc(bounds, -pi / 2, 1.5 * pi, false, paint);
  }

  @override
  bool shouldRepaint(_RingPainter old) =>
      color != old.color || strokeWidth != old.strokeWidth;
}

class _IconPainter extends CustomPainter {
  _IconPainter(this.layers, this.color, this.stroke, this.animation, this.reduce)
      : super(repaint: animation);

  final List layers;
  final Color color;
  final double stroke;
  final AnimationController animation;
  final bool reduce;
  static final _paths = <String, Path>{};

  @override
  void paint(Canvas canvas, Size size) {
    canvas.save();
    canvas.scale(size.width / 24);
    canvas.saveLayer(null, Paint());
    for (final layer in layers) {
      final List frames = layer['frames'];
      final index = reduce || !animation.isAnimating || frames.length == 1
          ? 0 : 1 + (animation.value * (frames.length - 2)).floor();
      final f = (frames[index] as List).cast<num>().map((v) => v.toDouble()).toList();
      canvas.save();
      canvas.transform(Float64List.fromList([
        f[0], f[1], 0, 0, f[2], f[3], 0, 0, 0, 0, 1, 0, f[4], f[5], 0, 1,
      ]));
      final cut = layer['cut'] as bool;
      final ink = cut ? const Color(0xff000000) : color;
      final paint = Paint()
        ..color = ink.withAlpha((ink.a * 255 * f[6]).round().clamp(0, 255))
        ..blendMode = cut ? BlendMode.dstOut : BlendMode.srcOver
        ..strokeCap = StrokeCap.round
        ..strokeJoin = StrokeJoin.round;
      for (final shape in layer['shapes']) {
        final String d = shape['d'];
        final path = _paths.putIfAbsent(d, () => parseSvgPathData(d));
        if (shape['fill']) canvas.drawPath(path, paint..style = PaintingStyle.fill);
        final double width = stroke * shape['stroke'];
        if (width > 0) {
          canvas.drawPath(path, paint..style = PaintingStyle.stroke..strokeWidth = width);
        }
      }
      canvas.restore();
    }
    canvas.restore();
    canvas.restore();
  }

  @override
  bool shouldRepaint(_IconPainter old) => layers != old.layers || color != old.color ||
      stroke != old.stroke || reduce != old.reduce;
}
