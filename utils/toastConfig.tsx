// utils/toastConfig.ts
import { StyleSheet, View, Text } from 'react-native';
import Toast, { BaseToast, ErrorToast, SuccessToast } from 'react-native-toast-message';

export const toastConfig = {
    success: (props: any) => (
        <BaseToast
            {...props}
            style={styles.successToast}
            contentContainerStyle={styles.toastContent}
            text1Style={styles.toastTitle}
            text2Style={styles.toastMessage}
        />
    ),
    error: (props: any) => (
        <ErrorToast
            {...props}
            style={styles.errorToast}
            contentContainerStyle={styles.toastContent}
            text1Style={styles.toastTitle}
            text2Style={styles.toastMessage}
        />
    ),
};

const styles = StyleSheet.create({
    successToast: {
        borderLeftColor: '#1ABA87',
        backgroundColor: '#313131',
        borderRadius: 16,
        marginHorizontal: 16,
        marginBottom: 48,
    },
    errorToast: {
        borderLeftColor: '#BA1A1A',
        backgroundColor: '#313131',
        borderRadius: 16,
        marginHorizontal: 16,
        marginBottom: 48,
    },
    toastContent: {
        paddingHorizontal: 16,
        borderRadius: 16,
    },
    toastTitle: {
        fontSize: 18,
        color: '#f3f3f3',
        fontWeight: '600',
    },
    toastMessage: {
        fontSize: 14,
        color: '#f3f3f3',
    },
});
