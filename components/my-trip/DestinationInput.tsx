import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';


type DestinationProps = {
    id?: string; 
    label: string;
    onPress: () => void;
    onEdit: () => void;
    onDelete: () => void;
    swiped?: boolean;
};


export const DestinationInput = ({ label, onPress }: DestinationProps) => (
    <TouchableOpacity style={styles.container} onPress={onPress}> 
        <Text style={styles.text}>{label}</Text>
    </TouchableOpacity>
);


const styles = StyleSheet.create({
    container: {
      
        width: 336,
        flexDirection: 'column', 
        borderRadius: 16,
        backgroundColor: 'transparent',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
    },
    

    text: {
        color: '#fff',
        fontSize: 16,
        marginLeft: 10, 
    }
});