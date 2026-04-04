import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

/// Top-level paths for the primary shell (single source of truth for tab order).
const List<String> shellPaths = ['/habits', '/journal', '/mood', '/coach'];

int selectedIndexForPath(String path) {
  final i = shellPaths.indexOf(path);
  return i < 0 ? 0 : i;
}

final GoRouter appRouter = GoRouter(
  initialLocation: '/habits',
  routes: [
    ShellRoute(
      builder: (context, state, child) {
        final index = selectedIndexForPath(state.uri.path);
        return _AppShell(
          selectedIndex: index,
          child: child,
        );
      },
      routes: [
        GoRoute(
          path: '/habits',
          builder: (context, state) =>
              const _PlaceholderScreen(title: 'Habits', screenKey: ValueKey<String>('screen-habits')),
        ),
        GoRoute(
          path: '/journal',
          builder: (context, state) =>
              const _PlaceholderScreen(title: 'Journal', screenKey: ValueKey<String>('screen-journal')),
        ),
        GoRoute(
          path: '/mood',
          builder: (context, state) =>
              const _PlaceholderScreen(title: 'Mood', screenKey: ValueKey<String>('screen-mood')),
        ),
        GoRoute(
          path: '/coach',
          builder: (context, state) =>
              const _PlaceholderScreen(title: 'Coach', screenKey: ValueKey<String>('screen-coach')),
        ),
      ],
    ),
  ],
);

class _AppShell extends StatelessWidget {
  const _AppShell({
    required this.selectedIndex,
    required this.child,
  });

  final int selectedIndex;
  final Widget child;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: child,
      bottomNavigationBar: NavigationBar(
        selectedIndex: selectedIndex,
        onDestinationSelected: (i) => context.go(shellPaths[i]),
        destinations: const [
          NavigationDestination(
            icon: Icon(Icons.check_circle_outline),
            label: 'Habits',
          ),
          NavigationDestination(
            icon: Icon(Icons.book_outlined),
            label: 'Journal',
          ),
          NavigationDestination(
            icon: Icon(Icons.mood_outlined),
            label: 'Mood',
          ),
          NavigationDestination(
            icon: Icon(Icons.psychology_outlined),
            label: 'Coach',
          ),
        ],
      ),
    );
  }
}

class _PlaceholderScreen extends StatelessWidget {
  const _PlaceholderScreen({
    required this.title,
    required this.screenKey,
  });

  final String title;
  final Key screenKey;

  @override
  Widget build(BuildContext context) {
    return Center(
      key: screenKey,
      child: Text(title),
    );
  }
}
