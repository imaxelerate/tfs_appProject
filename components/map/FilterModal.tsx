import { Modal, View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

type FilterModalProps = {
    showDialog: boolean;
    setShowDialog: (show: boolean) => void;
};

export const FilterModal = ({ showDialog, setShowDialog }: FilterModalProps) => {
    return (

        <Modal
            visible={showDialog}
            transparent={true}
            animationType="fade"
            onRequestClose={() => setShowDialog(false)}
        >
            <View style={styles.modalContainer}>
                <View style={styles.dialog}>
                    <Text style={styles.dialogTitle}>Map filter</Text>

                    <ScrollView>
                        <View style={styles.warningsContainer}>
                            <TouchableOpacity>
                                
                            </TouchableOpacity>
                            <TouchableOpacity>
                                
                            </TouchableOpacity>

                        </View>
                        <View style={styles.mapTypeContainer}>
                            <TouchableOpacity>

                            </TouchableOpacity>
                            <TouchableOpacity>
                                
                            </TouchableOpacity>
                            <TouchableOpacity>
                                
                            </TouchableOpacity>
                            <TouchableOpacity>
                                
                            </TouchableOpacity>
                        </View>
                    </ScrollView>

                    <TouchableOpacity 
                        style={styles.dialogButtonContainer}
                        onPress={() => setShowDialog(false)}
                    >
                        <View style={styles.buttonContainer}>
                            <FontAwesome name='close' size={24} color={'#f3f3f3'}/>
                            <Text style={styles.dialogButton}>Close</Text>
                        </View>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    modalContainer: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    dialog: {
        width: 336,
        padding: 16,
        backgroundColor: '#1a1a1a',
        opacity: 0.8,
        borderRadius: 16,
    },
    dialogTitle: {
        fontSize: 20,
        color: '#f3f3f3',
        marginBottom: 16,
        textAlign: 'center',
        fontWeight: 'bold',
    },
    warningsContainer: {

    },
    mapTypeContainer: {

    },
    dialogButtonContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        width: 140,
        height: 48,
        borderRadius: 16,
        backgroundColor: '#106681',
        marginTop: 16,
    },
    buttonContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
    },
    dialogButton: {
        color: '#f3f3f3',
        fontSize: 16,
    },
});
