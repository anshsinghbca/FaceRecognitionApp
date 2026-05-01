import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { useRouter } from 'expo-router';

export default function RoleSelection() {
  const router = useRouter(); 

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Role Selection</Text>

      <TouchableOpacity 
        style={[styles.roleButton, styles.activeButton]} 
        onPress={() => router.push('/adminFolder/adminlogin')} 
      >
        <Image
                source={require("../assets/images/admin.jpeg")}
                style={styles.logo}
              />
        <Text style={styles.buttonText}>Admin Login</Text>
      </TouchableOpacity>

      <TouchableOpacity 
         style={[styles.roleButton, styles.activeButton]}  
        onPress={() => router.push('/UserFolder/login')}  
      >
       <Image
               source={require("../assets/images/user.jpeg")}
               style={styles.logo}
             />
        <Text style={styles.buttonText}>User Login/Signup</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 40 },
  roleButton: {
    width: '80%',
    backgroundColor: '#E8EAF6',
    paddingVertical: 20,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 25,
  },
  activeButton: { backgroundColor: '#2979FF' },
  icon: { width: 50, height: 50, marginBottom: 10 },
  buttonText: { color: '#ffff', fontSize: 18, fontWeight: '600' },

  
});
