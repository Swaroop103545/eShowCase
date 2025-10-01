import React, { forwardRef, useImperativeHandle, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons' 
import Modal from 'react-native-modalbox';
import { scale } from '../../helpers/scale';
import { COLORS } from '../../helpers/colors';
import { Input } from '..';

export interface BottomSheetRef {
  open: () => void;
  close: () => void;
}

const TransactionBottomSheet = forwardRef<BottomSheetRef>((props, ref) => {
  const modalRef = useRef<Modal>(null);
  const [type, setType] = useState<'expense' | 'income'>('expense');

  useImperativeHandle(ref, () => ({
    open: () => modalRef.current?.open(),
    close: () => modalRef.current?.close(),
  }));

  return (
    <Modal
      ref={modalRef}
      style={styles.modal}
      position="bottom"
      backdropPressToClose={true}
      swipeToClose={true}
    >
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => modalRef.current?.close()}>
          <MaterialCommunityIcons name='close' color={COLORS.white} size={18} />
          </TouchableOpacity>
          <Text style={styles.headerText}>Add Transaction</Text>
        </View>

        <View style={styles.toggleContainer}>
          <TouchableOpacity
            style={[styles.toggleBtn, type === 'expense' && styles.activeToggle]}
            onPress={() => setType('expense')}
          >
            <Text style={styles.toggleText}>Expense</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.toggleBtn, type === 'income' && styles.activeToggle]}
            onPress={() => setType('income')}
          >
            <Text style={styles.toggleText}>Income</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.label}>Amount</Text>
        <Input
          placeholder="$ 0.00"
          value={''}
          keyboard="numeric"
          onChangeText={() => { } }
          onIconPress={() => { } }
        />

        <Text style={styles.label}>Category</Text>
        <TouchableOpacity style={styles.dropdown}>
          <Text style={{ color: '#999' }}>Select Category</Text>
        </TouchableOpacity>

        <Text style={styles.label}>Date & Time</Text>
        <TouchableOpacity style={styles.dropdown}>
          <Text style={{ color: '#999' }}>mm/dd/yyyy, --:-- --</Text>
        </TouchableOpacity>

        <Text style={styles.label}>Notes</Text>
        <Input
          placeholder="Add a note..."
          value={''}
          keyboard="default"
          onChangeText={() => { } }
          onIconPress={() => { } }
          isMultiline
          style={{height: scale(80)}}
        />

        <Text style={styles.label}>Receipt</Text>
        <TouchableOpacity style={styles.uploadBox}>
          <Text style={{ color: '#999' }}>Tap to upload receipt</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.submitBtn}>
          <Text style={styles.submitText}>Submit</Text>
        </TouchableOpacity>
      </ScrollView>
    </Modal>
  );
});

const styles = StyleSheet.create({
  modal: {
    height: '60%',
    borderTopLeftRadius: scale(20),
    borderTopRightRadius: scale(20),
    backgroundColor: COLORS.background,
  },
  content: {
    padding: scale(20),
  },
  header: {
    alignItems: 'center',
    marginBottom: scale(30),
    marginTop: scale(14),
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  headerText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: '600',
  },
  toggleContainer: {
    flexDirection: 'row',
    backgroundColor: COLORS.background,
    borderRadius: scale(10),
    overflow: 'hidden',
    marginBottom: scale(16),
  },
  toggleBtn: {
    flex: 1,
    padding: scale(12),
    alignItems: 'center',
  },
  activeToggle: {
    backgroundColor: COLORS.primary,
  },
  toggleText: {
    color: COLORS.white,
    fontWeight: '500',
  },
  label: {
    color: COLORS.textSecondary,
    marginBottom: 6,
    marginTop: 12,
  },
  input: {
    backgroundColor: COLORS.surface,
    color: COLORS.white,
    padding: scale(12),
    borderRadius: scale(8),
  },
  dropdown: {
    backgroundColor: COLORS.surface,
    padding: scale(12),
    borderRadius: scale(8),
  },
  uploadBox: {
    borderWidth: scale(1),
    borderStyle: 'dashed',
    borderColor: '#555',
    borderRadius: scale(10),
    height: scale(100),
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: scale(6),
  },
  submitBtn: {
    backgroundColor: COLORS.gradientStart,
    padding: scale(14),
    borderRadius: scale(10),
    alignItems: 'center',
    marginTop: scale(20),
  },
  submitText: {
    color: COLORS.black,
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default TransactionBottomSheet;
