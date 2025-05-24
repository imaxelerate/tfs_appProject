import { useState, useEffect} from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { FontAwesome, FontAwesome6, Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import { ref, onValue } from 'firebase/database';

import { database } from '~/utils/firebase';
import CommunityPost from '~/components/community/CommunityPost'

type CommunityPostProps = {
    id: string;
  text: string;
  user: string;
  time: number;
  tag: string;
  tagColor: string;
  comment: number;
  city: string;
}

export const CommunityPosts = () => {

    /*const posts = [
        { 
            id: '1',
            time: '30m',
            user: 'SurfGuy123',
            comment: 3,
            text: 'Saw a shark from a far while swimming earlier today, be cautious!!',
            tag: '#Warning',
            tagColor: '#6B35B0',
        },
        { 
            id: '2',
            time: '38m',
            user: 'FoodLover5',
            comment: 9,
            text: 'Ate a delicious lunch at ______! Highly recommend!! 10/10 crawfish!🦐',
            tag: '#Other',
            tagColor: '#D29404',
        },
        { 
            id: '3',
            time: '1h',
            user: 'CrazyGary',
            comment: 38,
            text: 'Two kangaroos are currently having a boxing fight at the beach! Stay out of their path or you might end up with a bloody nose!',
            tag: '#Danger',
            tagColor: '#BA1A1A',
        },
        { 
            id: '4',
            time: '1 day ago',
            user: 'ILoveHiking',
            comment: 1,
            text: 'Any one have any spare propane? I ran out.',
            tag: '#Help',
            tagColor: '#1ABA87',
        },
    ];*/

    const [posts, setPosts] = useState<CommunityPostProps[]>([]);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                /*const { coords } = await Location.getCurrentPositionAsync({});*/
                const coords = {
                    latitude: -31.953512,
                    longitude: 115.857048,
                };
                const [geo] = await Location.reverseGeocodeAsync(coords);
                const city = geo?.city ?? 'Unknown';

                const communityRef = ref(database, `communities/${city}/posts`);
                onValue(communityRef, (snapshot) => {
                    const data = snapshot.val();
                    if (!data) return setPosts([]);

                    const postArray = Object.entries(data).map(([id, value]: any) => ({
                        id,
                        text: value.text,
                        user: value.user,
                        time: value.time,
                        tag: value.tag,
                        tagColor: value.tagColor,
                        comment: value.comment || 0,
                        city,
                    }));
                    postArray.sort((a, b) => b.time - a.time);

                    setPosts(postArray);
                });
            } catch (error) {
                console.error('Error fetching posts:', error);
            }
        };

        fetchPosts();
    }, []);

    return (
        <FlatList 
            data={posts}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <CommunityPost {...item} />}
            style={styles.container}
            contentContainerStyle={{ paddingBottom: 200, gap: 16 }}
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