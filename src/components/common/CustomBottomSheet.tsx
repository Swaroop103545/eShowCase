import React, { forwardRef, useImperativeHandle, useRef } from 'react';
import { View, StyleSheet } from 'react-native';
import Modal from 'react-native-modalbox';

export interface BottomSheetRef {
  open: () => void;
  close: () => void;
}

interface CustomBottomSheetProps {
  children: React.ReactNode;
  height?: number;
}

const CustomBottomSheet = forwardRef<BottomSheetRef, CustomBottomSheetProps>(
  ({ children, height = 600 }, ref) => {
    const modalRef = useRef<Modal>(null);

    useImperativeHandle(ref, () => ({
      open: () => modalRef.current?.open(),
      close: () => modalRef.current?.close(),
    }));

    return (
      <Modal
        ref={modalRef}
        style={[styles.modal, { height }]}
        position="bottom"
        backdropPressToClose={true}
        swipeToClose={true}
      >
        <View style={styles.content}>{children}</View>
      </Modal>
    );
  }
);

const styles = StyleSheet.create({
  modal: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    overflow: 'hidden',
  },
  content: {
    flex: 1,
    padding: 16,
  },
});

export default CustomBottomSheet;
