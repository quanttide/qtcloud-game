import 'package:flutter/material.dart';

void main() {
  runApp(const QtcloudGameStudioApp());
}

class QtcloudGameStudioApp extends StatelessWidget {
  const QtcloudGameStudioApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: '量潮游戏云',
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.indigo),
      ),
      home: Scaffold(
        appBar: AppBar(title: const Text('量潮游戏云')),
        body: const Center(child: Text('工作台内容待上架')),
      ),
    );
  }
}
