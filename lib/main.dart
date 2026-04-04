import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:hive_flutter/hive_flutter.dart';
import 'package:provider/provider.dart';

import 'router.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await Hive.initFlutter();

  runApp(
    MultiProvider(
      providers: [
        Provider<GoRouter>.value(value: appRouter),
      ],
      child: const CtrlShiftApp(),
    ),
  );
}

class CtrlShiftApp extends StatelessWidget {
  const CtrlShiftApp({super.key});

  @override
  Widget build(BuildContext context) {
    final colorScheme = ColorScheme.fromSeed(
      seedColor: const Color(0xFF2DD4BF),
      brightness: Brightness.dark,
    );

    return MaterialApp.router(
      title: 'CTRL Shift',
      theme: ThemeData(
        colorScheme: colorScheme,
        useMaterial3: true,
        scaffoldBackgroundColor: colorScheme.surface,
      ),
      routerConfig: appRouter,
    );
  }
}
