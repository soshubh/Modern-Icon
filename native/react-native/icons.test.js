import React from "react";
import { act, create } from "react-test-renderer";
import { Path, G } from "react-native-svg";
import * as icons from "./index";

test("selection survives a tap and every icon renders", async () => {
  const catalog = require("./icons.json");
  expect(Object.keys(icons).map(name => name.toLowerCase()).sort()).toEqual(Object.keys(catalog).sort());
  const onPress = jest.fn();
  let tree;
  await act(async () => {
    tree = create(<icons.Heart active onPress={onPress} reducedMotion={false} />);
  });
  const paths = () => tree.root.findAllByType(Path);
  expect(paths()[0].props.fill).toBe("#000");
  await act(async () => {
    const button = tree.root.findAll(node => node.props.accessibilityRole === "button" && node.props.onPress)[0];
    button.props.onPress({});
  });
  expect(onPress).toHaveBeenCalledTimes(1);
  expect(tree.root.findAllByType(G).some(g => g.props.transform && g.props.transform[0] !== 1)).toBe(true);
  expect(paths()[0].props.fill).toBe("#000");
  await act(async () => tree.update(<icons.Heart active={false} onPress={onPress} />));
  expect(paths()[0].props.fill).toBe("none");
  for (const Icon of Object.values(icons)) {
    for (const variant of ["outline", "filled"]) {
      await act(async () => tree.update(<Icon variant={variant} />));
      expect(paths().length).toBeGreaterThan(0);
    }
  }
  await act(async () => tree.unmount());
});
