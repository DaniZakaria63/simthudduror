# UI and performance

1. **Colors and sizes come from `@/shared/theme`.** No hex values in components. New tokens are named by
   role, not hue.
2. **`Pressable` only**, never `TouchableOpacity`. Order styles base, variant, pressed/disabled, then the
   caller's `style`.
3. **Accessibility is part of the component:** role, label when the content is not text, state, 44 pt
   targets, WCAG AA contrast, Reduce Motion respected.
4. **Build every state:** loading, error with a retry, empty, data.
5. **Reuse `shared/components` first.** Follow `docs/design/` for new UI.
6. **Everything you start, you stop:** timers, listeners, subscriptions and animations get a cleanup, and
   async results are guarded against unmount.
7. **Lists that grow use `FlatList`** with a stable `renderItem` and `keyExtractor`, and no arrays or
   objects created per render for rows.
8. **Animate `transform` and `opacity`** with the native driver when a gesture is not driving them.
9. **Size images to their slot** and keep large media out of the bundle.
