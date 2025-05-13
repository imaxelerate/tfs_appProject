import { useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { FontAwesome, FontAwesome6, Ionicons } from '@expo/vector-icons';

type PostProps = {
    timeIcon: React.ReactNode;
    time: string;
    userIcon: React.ReactNode;
    user: string;
    commentIcon: React.ReactNode;
    comment: number;
    text: string;
    tag: string;
    tagColor: string;
    viewIcon: React.ReactNode;
};

const Post = ({ timeIcon, time, userIcon, user, commentIcon, comment, text, tag, tagColor, viewIcon }: PostProps) => (
    <View style={styles.postContainer}>
         <View style={styles.topContainer}>
            <View style={styles.infoContainer}>
                {timeIcon}
                <Text style={styles.timeText}>{time}</Text>
                {commentIcon}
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
                {userIcon}
                <Text style={styles.userText}>{user}</Text>
            </View>
            <TouchableOpacity>
                {viewIcon}
            </TouchableOpacity>
        </View>
    </View>
);

export const CommunityPosts = () => {

    const posts = [
        { 
            timeIcon: <FontAwesome6 name="clock" size={24} color="#f3f3f3" />,
            time: '30m',
            userIcon: <FontAwesome name="user" size={24} color="#f3f3f3" />,
            user: 'SurfGuy123',
            commentIcon: <FontAwesome name="comment" size={24} color="#f3f3f3" />,
            comment: 1,
            text: 'Saw a shark from a far while swimming earlier today, be cautious!!',
            tag: '#Warning',
            tagColor: '#6B35B0',
            viewIcon: <Ionicons name="chevron-forward" size={24} color="#f3f3f3" />,
        },
        { 
            timeIcon: <FontAwesome6 name="clock" size={24} color="#f3f3f3" />,
            time: '38m',
            userIcon: <FontAwesome name="user" size={24} color="#f3f3f3" />,
            user: 'FoodLover5',
            commentIcon: <FontAwesome name="comment" size={24} color="#f3f3f3" />,
            comment: 9,
            text: 'Ate a delicious lunch at ______! Highly recommend!! 10/10 crawfish!🦐',
            tag: '#Other',
            tagColor: '#D29404',
            viewIcon: <Ionicons name="chevron-forward" size={24} color="#f3f3f3" />,
        },
        { 
            timeIcon: <FontAwesome6 name="clock" size={24} color="#f3f3f3" />,
            time: '1h',
            userIcon: <FontAwesome name="user" size={24} color="#f3f3f3" />,
            user: 'CrazyGary',
            commentIcon: <FontAwesome name="comment" size={24} color="#f3f3f3" />,
            comment: 38,
            text: 'Two kangaroos are currently having a boxing fight at the beach! Stay out of their path or you might end up with a bloody nose!',
            tag: '#Danger',
            tagColor: '#BA1A1A',
            viewIcon: <Ionicons name="chevron-forward" size={24} color="#f3f3f3" />,
        },
        { 
            timeIcon: <FontAwesome6 name="clock" size={24} color="#f3f3f3" />,
            time: '1 day ago',
            userIcon: <FontAwesome name="user" size={24} color="#f3f3f3" />,
            user: 'ILoveHiking',
            commentIcon: <FontAwesome name="comment" size={24} color="#f3f3f3" />,
            comment: 1,
            text: 'Any one have any spare propane? I ran out.',
            tag: '#Help',
            tagColor: '#1ABA87',
            viewIcon: <Ionicons name="chevron-forward" size={24} color="#f3f3f3" />,
        },
    ];

    return (
        <FlatList 
            data={posts}
            keyExtractor={(item) => item.user + item.time}
            renderItem={({ item }) => <Post {...item} />}
            style={styles.container}
            contentContainerStyle={{ paddingBottom: 200, gap: 16}}
            showsVerticalScrollIndicator={false}
        />
    );
};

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