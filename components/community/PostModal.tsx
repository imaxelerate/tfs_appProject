import { useState } from 'react';
import { Modal, View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { push, ref } from 'firebase/database';
import uuid from 'react-native-uuid';
import { getAuth } from 'firebase/auth';
import { database } from '~/utils/firebase';
import * as Location from 'expo-location';

const MAX_LENGTH = 250;

type Props = {
    visible: boolean;
    onClose: () => void;
};

const tagOptions = [
    { label: 'Danger', color: '#BA1A1A' },
    { label: 'Warning', color: '#6B35B0' },
    { label: 'Help', color: '#1ABA87' },
    { label: 'Other', color: '#D29404' },
];

export const PostModal = ({ visible, onClose }: Props) => {
    const [text, setText] = useState('');
    const [selectedTag, setSelectedTag] = useState<{ label: string; color: string } | null>(null);
    

    const handlePost = async () => {
        const auth = getAuth();
        const user = auth.currentUser;

        if (!user || !text || !selectedTag) return;

        /*const { coords } = await Location.getCurrentPositionAsync({});*/
        const coords = {
            latitude: -31.953512,
            longitude: 115.857048,
        };
        const [geo] = await Location.reverseGeocodeAsync(coords);
        const city = geo?.city ?? 'Unknown';


        const post = {
            id: uuid.v4() as string,
            text,
            tag: `#${selectedTag.label}`,
            tagColor: selectedTag.color,
            comment: 0,
            time: Date.now(),
            user: user.displayName || user.email || 'Anonymous',
        };

        const communityRef = ref(database, `communities/${city}/posts`);
        await push(communityRef, post);

        setText('');
        setSelectedTag(null);
        onClose();
    };

    return (
        <Modal visible={visible} animationType="slide" transparent>
            <View style={styles.overlay}>
                <View style={styles.modal}>
                    <Text style={styles.title}>Create post</Text>

                    <TextInput
                        style={[styles.input, styles.textArea]}
                        placeholder="What's happening?"
                        placeholderTextColor="#f3f3f380"
                        value={text}
                        onChangeText={(t) => t.length <= MAX_LENGTH && setText(t)}
                        multiline
                    />

                    <Text style={styles.lengthIndicator}>
                        {text.length}/{MAX_LENGTH}
                    </Text>

                    <Text style={styles.label}>Choose a tag:</Text>
                    <View style={styles.tagContainer}>
                        {tagOptions.map((tag) => (
                            <TouchableOpacity
                                key={tag.label}
                                style={[
                                    styles.tagButton,
                                    selectedTag?.label === tag.label && {
                                        backgroundColor: tag.color,
                                    },
                                ]}
                                onPress={() => setSelectedTag(tag)}
                            >
                                <Text style={styles.tagText}>#{tag.label}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                    <View style={styles.buttonContainer}>
                        <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
                            <Text style={styles.cancelText}>Cancel</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.button} onPress={handlePost}>
                            <Text style={styles.buttonText}>Post</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: '#000000aa',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modal: {
        backgroundColor: '#1a1a1a',
        padding: 24,
        borderRadius: 16,
        width: '85%',
    },
    title: {
        fontSize: 20,
        color: '#f3f3f3',
        marginBottom: 12,
        textAlign: 'center'
    },
    input: {
        backgroundColor: '#313131',
        color: '#f3f3f3',
        padding: 12,
        borderRadius: 12,
        marginBottom: 12,
    },
    textArea: {
        height: 150,
        textAlignVertical: 'top',
    },
    lengthIndicator: {
        color: '#f3f3f380',
        fontSize: 12,
        textAlign: 'right',
        marginBottom: 12,
    },
    label: {
        color: '#f3f3f3',
        marginBottom: 8,
        fontSize: 16,
    },
    tagContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        marginBottom: 16,
    },
    tagButton: {
        backgroundColor: '#313131',
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 16,
    },
    tagText: {
        color: '#f3f3f3',
        fontSize: 14,
    },
    buttonContainer: {
        flexDirection: 'row',
        gap: 16,
        justifyContent: 'space-evenly',
        marginTop: 16,
    },
    button: {
        backgroundColor: '#106681',
        width: 120,
        height: 48,
        padding: 8,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
    },
    buttonText: {
        color: '#f3f3f3',
        textAlign: 'center',
        fontSize: 16,
    },
    cancelButton: {
        backgroundColor: '#BA1A1A',
        width: 120,
        height: 48,
        padding: 8,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
    },
    cancelText: {
        textAlign: 'center',
        color: '#f3f3f3',
        fontSize: 16,
    },
});