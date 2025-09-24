import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { COLORS } from "../../../helpers/colors";
import { scale } from "../../../helpers/scale";
import ColorSelector from "../ColorSelector";

type ProductOptionsProps = {
  colors: string[];
  selectedColor: string;
  onColorSelect: (color: string) => void;

  sizes?: string[];
  selectedSize?: string;
  onSizeSelect?: (size: string) => void;

  quantity: number;
  setQuantity: (q: number) => void;

  showSizes?: boolean;
};

const ProductOptions: React.FC<ProductOptionsProps> = ({
  colors,
  selectedColor,
  onColorSelect,
  sizes = [],
  selectedSize,
  onSizeSelect,
  quantity,
  setQuantity,
  showSizes = false,
}) => {
  return (
    <>
      <View style={styles.colorSizeRow}>
        <ColorSelector colors={colors} selected={selectedColor} onSelect={onColorSelect} />

        {showSizes && sizes.length > 0 && (
          <View style={styles.sizesRow}>
            {sizes.map((size) => (
              <TouchableOpacity
                key={size}
                style={[
                  styles.sizeBox,
                  selectedSize === size && {
                    borderColor: COLORS.primary,
                    backgroundColor: COLORS.primary + "20",
                  },
                ]}
                onPress={() => onSizeSelect?.(size)}
              >
                <Text
                  style={[
                    styles.sizeText,
                    selectedSize === size && { color: COLORS.primary, fontWeight: "700" },
                  ]}
                >
                  {size}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>

      <View style={styles.quantityRow}>
        <Text style={styles.quantityLabel}>Quantity:</Text>
        <View style={styles.counter}>
          <TouchableOpacity
            style={styles.counterBtnContainer}
            onPress={() => quantity > 1 && setQuantity(quantity - 1)}
          >
            <Text style={styles.counterBtn}>−</Text>
          </TouchableOpacity>
          <Text style={styles.counterValue}>{quantity}</Text>
          <TouchableOpacity
            style={styles.counterBtnContainer}
            onPress={() => setQuantity(quantity + 1)}
          >
            <Text style={styles.counterBtn}>＋</Text>
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  colorSizeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: scale(22),
  },
  sizesRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    flex: 1,
  },
  sizeBox: {
    flex: 1,
    minWidth: scale(36),
    height: scale(36),
    borderRadius: scale(12),
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: scale(4),
  },
  sizeText: { fontSize: scale(12), color: COLORS.text },

  quantityRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: scale(24),
  },
  quantityLabel: { fontSize: scale(14), color: COLORS.text, marginRight: scale(16) },
  counter: { flexDirection: "row", alignItems: "center" },
  counterBtnContainer: {
    backgroundColor: COLORS.surface,
    borderRadius: scale(12),
    paddingHorizontal: scale(10),
    paddingVertical: scale(4),
    marginHorizontal: scale(4),
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 2,
    elevation: 2,
  },
  counterBtn: { fontSize: scale(20), color: COLORS.primary, fontWeight: "700" },
  counterValue: { fontSize: scale(16), marginHorizontal: scale(10), fontWeight: "600" },
});

export default ProductOptions;
