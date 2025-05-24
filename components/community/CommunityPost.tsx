import { useRouter } from 'expo-router';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { FontAwesome, FontAwesome6, Ionicons } from '@expo/vector-icons';

import { formatTimeAgo } from '~/utils/time';

type PostProps = {
    id: string;
    time: number;
    user: string;
    comment: number;
    text: string;
    tag: string;
    tagColor: string;
    city: string;
};
 
const CommunityPost = ({ id, time, user, comment, text, tag, tagColor, city }: PostProps) => {
    const router = useRouter();

    return (
        <View 
            style={styles.postContainer}
        >
            <View style={styles.topContainer}>
                <View style={styles.infoContainer}>
                    <FontAwesome6 name="clock" size={24} color="#f3f3f3" />
                    <Text style={styles.timeText}>{formatTimeAgo(Number(time))}</Text>
                    <FontAwesome name="comment" size={24} color="#f3f3f3" />
                    <Text style={styles.commentText}>{comment}</Text>
                </View>
                <View style={[styles.tagContainer, { backgroundColor: tagColor }]}>
                    <Text style={styles.tagText}>{tag}</Text>
                </View>
            </View>
            <View style={styles.textContainer}>
                <Text style={styles.postText}>{text}</Text>
            </View>
            <View style={styles.bottomContainer}>
                <View style={styles.userContainer}>
                    <FontAwesome name="user" size={24} color="#f3f3f3" />
                    <Text style={styles.userText}>{user}</Text>
                </View>
                <TouchableOpacity
                    onPress={() => router.push({
                        pathname: `/community/${id}`,
                        params: { text, user, time, comment, tag, tagColor, city },
                    })}
                >
                    <Ionicons name="chevron-forward" size={24} color="#f3f3f3" />
                </TouchableOpacity>
            </View>
        </View>
    );
};

export default CommunityPost;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        width: 336,
        height: 150,
        paddingVertical: 8,
    },
    postContainer: {
        padding: 16,
        backgroundColor: '#313131',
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
        marginBottom: 16,
    },
    infoContainer: {
        flexDirection: 'row',
        alignItems: 'center',

        gap: 8,
    },
    tagContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 8,
        padding: 8,
        borderRadius: 16,
    },
    textContainer: {
        marginBottom: 16,
    },
    bottomContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    timeText: {
        color: '#f3f3f3',
    },
    commentText: {
        color: '#f3f3f3',
    },
    tagText: {
        color: '#f3f3f3',
        marginLeft: 4,
    },
    postText: {
        color: '#f3f3f3',
        fontSize: 16,
    },
    userContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    userText: {
        marginLeft: 8,
        color: '#f3f3f3',
    },
});