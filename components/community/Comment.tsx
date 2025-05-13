import { useRouter } from 'expo-router';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { FontAwesome, FontAwesome6, Ionicons } from '@expo/vector-icons';

type CommentProps = {
    id: string;
    user: string;
    comment: string;
};

const Comment = ({ id, user, comment }: CommentProps) => {

    return (
        <View 
            style={styles.commentContainer}
        >
            <View style={styles.topContainer}>
                <View style={styles.infoContainer}>
                    <FontAwesome name="user" size={24} color="#f3f3f3" />
                    <Text style={styles.userText}>{user}</Text>
                </View>
            </View>
            <View>
                <Text style={styles.text}>{comment}</Text>
            </View>
        </View>
    );
};

export default Comment;

const styles = StyleSheet.create({
    commentContainer: {
        padding: 16,
        backgroundColor: '#1a1a1a',
        alignSelf: 'stretch',
        borderRadius: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
        elevation: 5,
    },
    topContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    infoContainer: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        justifyContent: 'center',
        gap: 8,
    },
    userText: {
        color: '#f3f3f3'
    },
    text: {
        color: '#f3f3f3',
    }
});