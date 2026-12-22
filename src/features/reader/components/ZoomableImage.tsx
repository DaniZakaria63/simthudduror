import { useEffect, useState } from 'react';
import {
  Animated,
  Image,
  StyleSheet,
  View,
  type ImageSourcePropType,
} from 'react-native';

import { useReduceMotion } from '@/shared/hooks/useReduceMotion';

import { createZoomController } from '../zoomController';

export type ZoomableImageProps = {
  source: ImageSourcePropType;
  accessibilityLabel: string;
  testID?: string;
};

export function ZoomableImage({
  source,
  accessibilityLabel,
  testID,
}: ZoomableImageProps) {
  const [zoom] = useState(() => createZoomController(getImageSize(source)));
  const reduceMotion = useReduceMotion();
  const { scale, x, y } = zoom.values;

  useEffect(() => zoom.attach(), [zoom]);
  useEffect(() => zoom.setReduceMotion(reduceMotion), [reduceMotion, zoom]);

  return (
    <View
      {...zoom.panHandlers}
      onLayout={({ nativeEvent }) => zoom.setViewport(nativeEvent.layout)}
      style={styles.container}
      testID={testID}
    >
      <Animated.View
        pointerEvents="none"
        style={[
          styles.layer,
          { transform: [{ translateX: x }, { translateY: y }] },
        ]}
      >
        <Animated.View style={[styles.layer, { transform: [{ scale }] }]}>
          <Image
            accessible
            accessibilityLabel={accessibilityLabel}
            accessibilityRole="image"
            source={source}
            style={styles.image}
          />
        </Animated.View>
      </Animated.View>
    </View>
  );
}

function getImageSize(source: ImageSourcePropType) {
  const asset = Image.resolveAssetSource(source);
  return { width: asset?.width ?? 0, height: asset?.height ?? 0 };
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: 'hidden',
  },
  layer: {
    flex: 1,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
});
