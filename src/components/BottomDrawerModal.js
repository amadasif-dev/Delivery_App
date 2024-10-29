import React, {useState} from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import Modal from 'react-native-modal';

const BottomDrawer = ({isVisible, onClose, children, country}) => {
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={isVisible}
      onRequestClose={onClose}
      style={styles.modal}>
      <View style={styles.drawerContainer}>
        <Text style={styles.drawerText}>This is a bottom drawer!</Text>
        {children}
        <TouchableOpacity style={styles.closeButton} onPress={toggleModal}>
          <Text style={styles.buttonText}>Close</Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f8f8',
  },

  modal: {
    justifyContent: 'flex-end',
    margin: 0,
  },
  drawerContainer: {
    backgroundColor: 'white',
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    height: '50%',
  },
  drawerText: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 20,
  },
  closeButton: {
    backgroundColor: '#6200ea',
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
});

export default BottomDrawer;
