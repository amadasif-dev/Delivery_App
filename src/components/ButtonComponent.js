
import React from "react";
import { Text, TouchableOpacity, View, StyleSheet, } from 'react-native';
import AppColors from "../theme/AppColors";

export const ButtonTypes = props => {
    const { text, icon, onPress, style, btnLabelStyle } = props;
    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.button}
                onPress={onPress}
                style={[styles.button, styles.buttonText, style && { ...style }]}>
                {icon && < props.icon />}

                <Text
                    style={
                        btnLabelStyle !== undefined
                            ? [styles.buttonText, btnLabelStyle]
                            : [styles.buttonText, { ...btnLabelStyle }]
                    }>
                    {text}</Text>
            </TouchableOpacity>

        </View>
    )
}


const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    button: {
        backgroundColor: AppColors.darkPurple,
        width: 274,
        height: 50,
        borderRadius: 50,
        padding: 10,
        elevation: 5,
        shadowOpacity: 0.5,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        shadowRadius: AppColors.darkPurple,
        elevation: 2,

    },
    buttonText: {
        color: AppColors.white,
        fontSize: 14,
        textAlign: 'center',
        justifyContent: 'center',
        fontFamily: 'Inter-Regular',
        paddingHorizontal: 5,
    },

});
