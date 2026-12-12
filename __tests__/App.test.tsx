/**
 * @format
 */

import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import ReactTestRenderer from 'react-test-renderer';
import App from '../App';
import { AppNavigator } from '../src/navigations';

const TEST_METRICS = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 44, left: 0, right: 0, bottom: 34 },
};

beforeEach(() => {
  jest.useFakeTimers();
});

afterEach(() => {
  jest.useRealTimers();
});

test('App renders correctly', async () => {
  let tree: ReactTestRenderer.ReactTestRenderer;

  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(<App />);
  });

  await ReactTestRenderer.act(() => {
    tree!.unmount();
  });
});

test('AppNavigator opens on HomeScreen and welcomes the user', async () => {
  let tree: ReactTestRenderer.ReactTestRenderer;

  await ReactTestRenderer.act(() => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider initialMetrics={TEST_METRICS}>
        <AppNavigator />
      </SafeAreaProvider>,
    );
  });

  const textNodes = tree!.root.findAll(
    node => typeof node.props.children === 'string',
  );
  const renderedText = textNodes.map(node => node.props.children).join(' ');

  expect(renderedText).toContain('Welcome to NewDemo');
  expect(renderedText).toContain('Get Started');
  expect(renderedText).toContain('Quick Highlights');

  await ReactTestRenderer.act(() => {
    tree!.unmount();
  });
});
