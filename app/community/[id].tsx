import { useState, useEffect } from 'react';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import { FontAwesome, FontAwesome6, Ionicons } from '@expo/vector-icons';

import { TopBar } from '~/components/TopBar';
import Comment from '~/components/community/Comment';
import { BottomNavBar } from '~/components/BottomNavBar';

import { formatTimeAgo } from '~/utils/time';

import { database } from '~/utils/firebase';
import { ref, onValue, push, runTransaction } from 'firebase/database';
import { getAuth } from 'firebase/auth';

export default function PostDetail() {
    const { id, user, time, comment, text, tag, tagColor, city } = useLocalSearchParams();
    const [comments, setComments] = useState<any[]>([]);
    const [newComment, setNewComment] = useState('');

    const [inputHeight, setInputHeight] = useState(48);

    useEffect(() => {
        const postRef = ref(database, `communities/${city}/posts/${id}/comments`);
        const unsubscribe = onValue(postRef, (snapshot) => {
            const data = snapshot.val();
            if (data) {
                const parsedComments = Object.entries(data).map(([id, value]: any) => ({
                    id,
                    ...value,
                    city,
                }));
                setComments(parsedComments);
            } else {
                setComments([]);
            }
        });

        return () => unsubscribe();
    }, [id, city]);

    const handleSendComment = async () => {
        if (newComment.trim() === '') return;
    
        const auth = getAuth();
        const user = auth.currentUser;
        const username = user?.displayName || user?.email || 'Anonymous';
    
        const newCommentObj = {
            user: username,
            comment: newComment,
        };
    
        const commentsRef = ref(database, `communities/${city}/posts/${id}/comments`);
        await push(commentsRef, newCommentObj);
    
        const postRef = ref(database, `communities/${city}/posts/${id}`);
        await runTransaction(postRef, (post) => {
            if (post) {
                post.comment = (post.comment || 0) + 1;
            }
            return post;
        });
    
        setNewComment('');
    };

    return (
        <>
            <TopBar opacity={1} title="Communities" canGoBack></TopBar>
            <View style={styles.container}>
                <View style={styles.postContainer}>
                    <View style={styles.topContainer}>
                        <View style={styles.infoContainer}>
                            <FontAwesome6 name="clock" size={24} color="#f3f3f3" />
                            <Text style={styles.timeText}>{formatTimeAgo(Number(time))}</Text>
                            <FontAwesome name="comment" size={24} color="#f3f3f3" />
                            <Text style={styles.commentText}>{comments.length}</Text>
                        </View>
                        <View style={[styles.tagContainer, { backgroundColor: tagColor as string}]}>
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
                    </View>
                    <ScrollView style={styles.commentsContainer} contentContainerStyle={{ paddingBottom: 100, gap: 16 }}>
                        {comments.map((c) => (
                            <Comment key={c.id} user={c.user} comment={c.comment} />
                        ))}
                    </ScrollView>
                    <View style={styles.commentInputContainer}>
                        <TextInput
                            value={newComment}
                            onChangeText={setNewComment}
                            placeholder="Comment..."
                            placeholderTextColor="#31313150"
                            style={styles.commentInput}
                        />
                        <TouchableOpacity style={styles.sendButton} onPress={handleSendComment}>
                            <Ionicons name="send-sharp" size={24} color="#f3f3f3" />
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
            <BottomNavBar></BottomNavBar>
        </>

    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#1e1e1e',
        alignItems: 'center',
        paddingTop: 145,
        justifyContent: 'flex-start',
        padding: 16,
    },
    postContainer: {
        padding: 16,
        backgroundColor: '#313131',
        width: 336,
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
    commentsContainer: {
        marginTop: 16,
        width: '100%',
        height: 360,
    },
    commentInputContainer: {
        flexDirection: 'row',
        marginTop: 16,
        gap: 8,
    },
    commentInput: {
        flex: 1,
        color: '#313131',
        backgroundColor: '#f3f3f3',
        borderColor: '#106681',
        borderStyle: 'solid',
        borderWidth: 5,
        padding: 8,
        fontSize: 16,
        width: 'auto',
        height: 48,
        borderRadius: 16,
    },
    sendButton: {
        alignItems: 'center',
        justifyContent: 'center',
        width: 48,
        height: 48,
        backgroundColor: '#106681',
        borderRadius: 16,
    }
});
