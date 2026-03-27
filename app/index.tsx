import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

import { UserCard } from '../components/UserCard';

type User = {
    id: string;
    name: string;
    role: string;
    email: string;
    online: boolean;
};

type SetUsers = (value: User[] | ((prev: User[]) => User[])) => void;

const initialUsers: User[] = [
    {
        id: '1',
        name: 'Ana Souza',
        role: 'Desenvolvedora Mobile',
        email: 'ana.souza@email.com',
        online: true,
    },
    {
        id: '2',
        name: 'Bruno Lima',
        role: 'UI Designer',
        email: 'bruno.lima@email.com',
        online: false,
    },
    {
        id: '3',
        name: 'Carla Mendes',
        role: 'Product Owner',
        email: 'carla.mendes@email.com',
        online: true,
    },
];

export default function HomeScreen() {
    const [users, setUsers] = ((React as unknown) as { useState: (initial: User[]) => [User[], SetUsers] }).useState(initialUsers);

    const toggleUserStatus = (id: string) => {
        setUsers((currentUsers: User[]) =>
            currentUsers.map((user: User) =>
                user.id === id ? { ...user, online: !user.online } : user,
            ),
        );
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>UserCard Screen</Text>
            <Text style={styles.subtitle}>Lista de usuarios</Text>

            <FlatList<User>
                data={users}
                keyExtractor={(item: User) => item.id}
                contentContainerStyle={styles.listContent}
                renderItem={({ item }: { item: User }) => (
                    <UserCard
                        name={item.name}
                        role={item.role}
                        email={item.email}
                        online={item.online}
                        onToggleStatus={() => toggleUserStatus(item.id)}
                    />
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f4f7fb',
        paddingHorizontal: 16,
        paddingTop: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: '700',
        color: '#123055',
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 16,
        color: '#45688f',
        marginBottom: 16,
    },
    listContent: {
        paddingBottom: 16,
        gap: 12,
    },
});
