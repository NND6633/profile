import React, { useState } from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Formik } from 'formik';
import { useProfile } from '../context/ProfileContext';
import { useTheme } from '../context/ThemeContext';
import { editProfileSchema } from '../utils/validationSchemas';
import CustomButton from '../components/CustomButton';

export default function EditProfileScreen({ navigation }) {
  const { profile, setProfile } = useProfile();
  const { theme, themeMode } = useTheme();
  const [focusedField, setFocusedField] = useState(null);

  const handleSave = (values) => {
    setProfile(prev => ({ ...prev, ...values }));
    Alert.alert(
      'Thành công! ✅',
      'Hồ sơ của bạn đã được cập nhật',
      [
        {
          text: 'OK',
          onPress: () => navigation.goBack(),
        },
      ]
    );
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
    },
    scrollContent: {
      flexGrow: 1,
      padding: 24,
    },
    headerSection: {
      marginBottom: 32,
      marginTop: 8,
    },
    title: {
      fontSize: 28,
      fontWeight: '800',
      color: theme.text,
      marginBottom: 8,
      letterSpacing: -0.5,
    },
    subtitle: {
      fontSize: 15,
      color: theme.text,
      opacity: 0.6,
      fontWeight: '400',
    },
    formSection: {
      gap: 20,
    },
    inputGroup: {
      marginBottom: 8,
    },
    label: {
      fontSize: 14,
      fontWeight: '600',
      color: theme.text,
      marginBottom: 8,
      opacity: 0.9,
    },
    inputContainer: {
      position: 'relative',
    },
    input: {
      borderWidth: 2,
      borderColor: theme.border,
      backgroundColor: themeMode === 'dark' ? '#1A1A1A' : '#FFFFFF',
      color: theme.text,
      paddingHorizontal: 16,
      paddingVertical: 14,
      borderRadius: 12,
      fontSize: 16,
      fontWeight: '500',
    },
    inputFocused: {
      // Changed focus color to Amber
      borderColor: '#F59E0B',
      borderWidth: 2,
      shadowColor: '#F59E0B',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.2,
      shadowRadius: 8,
      elevation: 4,
    },
    inputError: {
      borderColor: '#EF4444', // Kept red for errors
    },
    textArea: {
      minHeight: 120,
      textAlignVertical: 'top',
      paddingTop: 14,
    },
    characterCount: {
      fontSize: 12,
      color: theme.text,
      opacity: 0.5,
      textAlign: 'right',
      marginTop: 6,
      fontWeight: '500',
    },
    characterCountLimit: {
      color: '#EF4444', // Kept red for warning
    },
    errorText: {
      color: '#EF4444', // Kept red for errors
      fontSize: 13,
      marginTop: 6,
      fontWeight: '500',
      marginLeft: 4,
    },
    errorContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 6,
    },
    errorIcon: {
      fontSize: 16,
      marginRight: 4,
    },
    buttonContainer: {
      marginTop: 32,
      gap: 12,
    },
    cancelButton: {
      backgroundColor: themeMode === 'dark' ? '#1A1A1A' : '#F3F4F6',
      borderRadius: 12,
      paddingVertical: 16,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: theme.border,
    },
    cancelButtonText: {
      color: theme.text,
      fontSize: 16,
      fontWeight: '600',
    },
    infoCard: {
      // Changed info card colors to an Amber theme
      backgroundColor: themeMode === 'dark' ? '#2A2A2A' : '#FFFBEB',
      borderRadius: 12,
      padding: 16,
      marginBottom: 24,
      borderWidth: 1,
      borderColor: themeMode === 'dark' ? '#78350F' : '#FDE68A',
    },
    infoText: {
      fontSize: 14,
      // Changed info text colors to match the new Amber theme
      color: themeMode === 'dark' ? '#FCD34D' : '#B45309',
      fontWeight: '500',
      lineHeight: 20,
    },
  });

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      <Formik
        initialValues={{ name: profile.name, bio: profile.bio }}
        validationSchema={editProfileSchema}
        onSubmit={handleSave}
      >
        {({ handleChange, handleSubmit, values, errors, touched, setFieldTouched }) => (
          <ScrollView
            style={styles.container}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {/* Header */}
            <View style={styles.headerSection}>
              <Text style={styles.title}>Chỉnh sửa hồ sơ ✏️</Text>
              <Text style={styles.subtitle}>
                Cập nhật thông tin cá nhân của bạn
              </Text>
            </View>

            {/* Info Card */}
            <View style={styles.infoCard}>
              <Text style={styles.infoText}>
                💡 Mẹo: Hãy để tên và bio phản ánh đúng cá tính của bạn!
              </Text>
            </View>

            {/* Form Section */}
            <View style={styles.formSection}>
              {/* Name Input */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Tên hiển thị</Text>
                <View style={styles.inputContainer}>
                  <TextInput
                    style={[
                      styles.input,
                      focusedField === 'name' && styles.inputFocused,
                      touched.name && errors.name && styles.inputError,
                    ]}
                    placeholder="Nhập tên của bạn"
                    placeholderTextColor={themeMode === 'dark' ? '#666' : '#999'}
                    value={values.name}
                    onChangeText={handleChange('name')}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => {
                      setFocusedField(null);
                      setFieldTouched('name');
                    }}
                    maxLength={50}
                    autoCapitalize="words"
                  />
                </View>
                {touched.name && errors.name ? (
                  <View style={styles.errorContainer}>
                    <Text style={styles.errorIcon}>⚠️</Text>
                    <Text style={styles.errorText}>{errors.name}</Text>
                  </View>
                ) : (
                  <Text style={styles.characterCount}>
                    {values.name.length}/50
                  </Text>
                )}
              </View>

              {/* Bio Input */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Tiểu sử</Text>
                <View style={styles.inputContainer}>
                  <TextInput
                    style={[
                      styles.input,
                      styles.textArea,
                      focusedField === 'bio' && styles.inputFocused,
                      touched.bio && errors.bio && styles.inputError,
                    ]}
                    placeholder="Viết một vài dòng về bản thân bạn..."
                    placeholderTextColor={themeMode === 'dark' ? '#666' : '#999'}
                    value={values.bio}
                    onChangeText={handleChange('bio')}
                    onFocus={() => setFocusedField('bio')}
                    onBlur={() => {
                      setFocusedField(null);
                      setFieldTouched('bio');
                    }}
                    multiline
                    numberOfLines={4}
                    maxLength={200}
                    textAlignVertical="top"
                  />
                </View>
                {touched.bio && errors.bio ? (
                  <View style={styles.errorContainer}>
                    <Text style={styles.errorIcon}>⚠️</Text>
                    <Text style={styles.errorText}>{errors.bio}</Text>
                  </View>
                ) : (
                  <Text
                    style={[
                      styles.characterCount,
                      values.bio.length >= 180 && styles.characterCountLimit,
                    ]}
                  >
                    {values.bio.length}/200
                  </Text>
                )}
              </View>
            </View>

            {/* Buttons */}
            <View style={styles.buttonContainer}>
              <CustomButton
                title="💾 Lưu thay đổi"
                onPress={handleSubmit}
              />
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => navigation.goBack()}
                activeOpacity={0.7}
              >
                <Text style={styles.cancelButtonText}>Hủy</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        )}
      </Formik>
    </KeyboardAvoidingView>
  );
}