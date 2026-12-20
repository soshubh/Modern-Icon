Add a uniquely named JSON file for a native release. Use a single line of user-facing text per platform.

```json
{"flutter":"Respect reduced motion while loading.", "react-native":"Improve tap feedback."}
```

Valid keys are flutter, react-native, swift and compose. The version PR combines
pending notes into one alpha bump per affected platform. Review the generated
documentation and test results before tagging. See native/RELEASING.md.
