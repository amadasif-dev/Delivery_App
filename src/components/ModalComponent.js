// CustomModal.js
import React from 'react';
import {Modal, View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import AppColors from '../theme/AppColors';
import AppIcons from '../constants/AppIcons';

const paymentOptions = [
  {label: 'Cash'},
  {label: 'Jazz Cash'},
  {label: 'EasyPaisa'},
  {label: 'Bank Transfer'},
  {label: 'On Credit'},
];
const CustomModal = ({isVisible, onClose, children, country}) => {
  const modalContent = () => {
    return (
      <>
        <View style={styles.textBody}>
          {paymentOptions.map((option, index) => (
            <TouchableOpacity>
              <View
                style={{
                  flexDirection: 'row',
                  backgroundColor: AppColors.secondary,
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  borderRadius: 10,
                  margin: 10,
                  paddingVertical: 10,
                  paddingHorizontal: 15,
                }}>
                <Text style={styles.txtStyle}>{option.label}</Text>
                <AppIcons.icArrowRight />
              </View>
            </TouchableOpacity>
          ))}
        </View>
        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
          <AppIcons.icCancel height={30} width={30} style={styles.icon} />
        </TouchableOpacity>
      </>
    );
  };

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={isVisible}
      onRequestClose={onClose}>
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <Text style={styles.titleStyle}>Cash Payment Methods</Text>
          {children}
        </View>
        <TouchableOpacity activeOpacity={1} style={styles.modalContent}>
          {modalContent()}
        </TouchableOpacity>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
  },
  modalContent: {
    backgroundColor: AppColors.dark,
    padding: 20,
    borderRadius: 10,
  },
  closeButton: {
    alignSelf: 'flex-end',
    padding: 5,
  },
  closeButtonText: {
    color: AppColors.white,
  },
  textBody: {
    paddingHorizontal: 10,
    borderRadius: 10,
    maxHeight: '100%',
  },
  txtStyle: {
    fontSize: 15,
    color: AppColors.white,
  },
  titleStyle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: AppColors.white,
    textAlign: 'center',
    letterSpacing: 0.5,
  },
});

export default CustomModal;
