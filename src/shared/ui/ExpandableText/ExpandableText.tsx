import { colors } from "@/shared/config/theme/colors";
import React, { useState } from "react";
import { Pressable, StyleProp, Text, TextStyle, View } from "react-native";

type Props = {
  text: string;
  style?: StyleProp<TextStyle>;
  numberOfLines?: number;
};

export const ExpandableText = ({ text, style, numberOfLines = 2 }: Props) => {
  const [expanded, setExpanded] = useState(false);
  const canExpand = text.length > 120 || text.includes("\n");

  return (
    <View>
      <Text style={style} numberOfLines={expanded ? undefined : numberOfLines}>
        {text}
      </Text>
      {canExpand && !expanded && (
        <Pressable onPress={() => setExpanded((p) => !p)}>
          <Text style={{ color: colors.accent.default, marginTop: 4 }}>
            Показать ещё
          </Text>
        </Pressable>
      )}
    </View>
  );
};
