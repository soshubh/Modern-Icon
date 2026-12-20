export const nativeFeedback = {
  "react-native": "Use disabled with onPress to block repeated taps. While saving, show ActivityIndicator in the parent. Update active on confirmation and announce errors with a retry action. This renderer has no status prop.",
  "android-compose": "Keep request state in the host composable. Show CircularProgressIndicator while saving and restore the icon on completion. Update active on success and use a Snackbar with a retry action on failure. The icon has no status parameter.",
  "flutter": "Flutter 0.3.0-alpha.1 adds optional request feedback. Set status to ModernIconStatus.loading to show a ring and block taps. Use ModernIconStatus.success or ModernIconStatus.error for the outcome, then null to reset. Set disabled to block taps independently. Keep active bound to selection and show a readable result message.",
  "swiftui": "Use ProgressView while saving and disable the control with .disabled(isSaving). Update active after confirmation and show a retry action on failure. ModernIcon has no status parameter."
} as const;
