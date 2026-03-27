import { Pressable, StyleSheet, Text, View } from 'react-native';

type UserCardProps = {
  name: string;
  role: string;
  email: string;
  online: boolean;
  onToggleStatus: () => void;
};

export function UserCard({
  name,
  role,
  email,
  online,
  onToggleStatus,
}: UserCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Text style={styles.name}>{name}</Text>
        <View
          style={[
            styles.statusBadge,
            online ? styles.statusOnline : styles.statusOffline,
          ]}
        >
          <Text style={styles.statusText}>{online ? 'Online' : 'Offline'}</Text>
        </View>
      </View>

      <Text style={styles.role}>{role}</Text>
      <Text style={styles.email}>{email}</Text>

      <Pressable
        style={[
          styles.button,
          online ? styles.buttonOfflineAction : styles.buttonOnlineAction,
        ]}
        onPress={onToggleStatus}
      >
        <Text style={styles.buttonText}>
          {online ? 'Definir como Offline' : 'Definir como Online'}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#d5e2f2',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  name: {
    flex: 1,
    fontSize: 18,
    fontWeight: '700',
    color: '#17365d',
  },
  role: {
    fontSize: 15,
    color: '#2f5f94',
    marginBottom: 2,
  },
  email: {
    fontSize: 14,
    color: '#5f7ea3',
    marginBottom: 12,
  },
  statusBadge: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  statusOnline: {
    backgroundColor: '#d9f7e8',
  },
  statusOffline: {
    backgroundColor: '#ffe0e0',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#28496f',
    textTransform: 'uppercase',
  },
  button: {
    borderRadius: 10,
    alignItems: 'center',
    paddingVertical: 10,
  },
  buttonOnlineAction: {
    backgroundColor: '#215d9c',
  },
  buttonOfflineAction: {
    backgroundColor: '#a94747',
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '700',
  },
});
