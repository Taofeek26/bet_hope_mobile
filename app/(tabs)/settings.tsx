import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Switch,
  Linking,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { Card } from '@/components/ui/Card';
import { useSettingsStore } from '@/stores/settingsStore';
import { useAuthStore } from '@/stores/authStore';
import { colors } from '@/constants/colors';

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const {
    theme,
    setTheme,
    notificationsEnabled,
    toggleNotifications,
    predictionNotifications,
    setPredictionNotifications,
    matchNotifications,
    setMatchNotifications,
  } = useSettingsStore();
  const { user, isAuthenticated, logout } = useAuthStore();

  const handleLogout = async () => {
    await logout();
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Settings</Text>
        <Text style={styles.subtitle}>Customize your experience</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Account Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>
          <Card>
            {isAuthenticated ? (
              <View style={styles.accountInfo}>
                <View style={styles.avatar}>
                  <Ionicons name="person" size={24} color={colors.brand} />
                </View>
                <View style={styles.accountDetails}>
                  <Text style={styles.username}>{user?.username}</Text>
                  <Text style={styles.email}>{user?.email}</Text>
                </View>
              </View>
            ) : (
              <TouchableOpacity style={styles.loginButton}>
                <Ionicons name="log-in-outline" size={20} color={colors.brand} />
                <Text style={styles.loginText}>Sign In / Register</Text>
              </TouchableOpacity>
            )}
          </Card>
        </View>

        {/* Notifications Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notifications</Text>
          <Card>
            <SettingRow
              icon="notifications-outline"
              title="Push Notifications"
              subtitle="Receive notifications"
              value={notificationsEnabled}
              onToggle={toggleNotifications}
            />
            <View style={styles.divider} />
            <SettingRow
              icon="trending-up-outline"
              title="Prediction Alerts"
              subtitle="New predictions for your favorite teams"
              value={predictionNotifications}
              onToggle={setPredictionNotifications}
              disabled={!notificationsEnabled}
            />
            <View style={styles.divider} />
            <SettingRow
              icon="football-outline"
              title="Match Updates"
              subtitle="Live scores and results"
              value={matchNotifications}
              onToggle={setMatchNotifications}
              disabled={!notificationsEnabled}
            />
          </Card>
        </View>

        {/* Appearance Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Appearance</Text>
          <Card>
            <View style={styles.themeOptions}>
              {(['light', 'dark', 'system'] as const).map((t) => (
                <TouchableOpacity
                  key={t}
                  onPress={() => setTheme(t)}
                  style={[
                    styles.themeOption,
                    theme === t && styles.themeOptionActive,
                  ]}
                >
                  <Ionicons
                    name={
                      t === 'light'
                        ? 'sunny-outline'
                        : t === 'dark'
                        ? 'moon-outline'
                        : 'phone-portrait-outline'
                    }
                    size={20}
                    color={theme === t ? colors.brand : colors.textMuted}
                  />
                  <Text
                    style={[
                      styles.themeOptionText,
                      theme === t && styles.themeOptionTextActive,
                    ]}
                  >
                    {t.charAt(0).toUpperCase() + t.slice(1)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </Card>
        </View>

        {/* About Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          <Card>
            <MenuItem
              icon="information-circle-outline"
              title="About Bet Hope"
              onPress={() => {}}
            />
            <View style={styles.divider} />
            <MenuItem
              icon="document-text-outline"
              title="Terms of Service"
              onPress={() => Linking.openURL('https://example.com/terms')}
            />
            <View style={styles.divider} />
            <MenuItem
              icon="shield-checkmark-outline"
              title="Privacy Policy"
              onPress={() => Linking.openURL('https://example.com/privacy')}
            />
            <View style={styles.divider} />
            <MenuItem
              icon="help-circle-outline"
              title="Help & Support"
              onPress={() => {}}
            />
          </Card>
        </View>

        {/* Logout */}
        {isAuthenticated && (
          <View style={styles.section}>
            <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
              <Ionicons name="log-out-outline" size={20} color={colors.error} />
              <Text style={styles.logoutText}>Sign Out</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Version */}
        <Text style={styles.version}>Version 1.0.0</Text>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

function SettingRow({
  icon,
  title,
  subtitle,
  value,
  onToggle,
  disabled,
}: {
  icon: string;
  title: string;
  subtitle: string;
  value: boolean;
  onToggle: (value: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <View style={[styles.settingRow, disabled && styles.settingRowDisabled]}>
      <Ionicons
        name={icon as any}
        size={22}
        color={disabled ? colors.textMuted : colors.textSecondary}
      />
      <View style={styles.settingInfo}>
        <Text style={[styles.settingTitle, disabled && styles.textDisabled]}>
          {title}
        </Text>
        <Text style={[styles.settingSubtitle, disabled && styles.textDisabled]}>
          {subtitle}
        </Text>
      </View>
      <Switch
        value={value}
        onValueChange={onToggle}
        disabled={disabled}
        trackColor={{ false: colors.surface, true: colors.brand }}
        thumbColor={colors.text}
      />
    </View>
  );
}

function MenuItem({
  icon,
  title,
  onPress,
}: {
  icon: string;
  title: string;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
      <Ionicons name={icon as any} size={22} color={colors.textSecondary} />
      <Text style={styles.menuItemText}>{title}</Text>
      <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 2,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textMuted,
    marginBottom: 8,
    marginLeft: 4,
  },
  accountInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.brand + '20',
    alignItems: 'center',
    justifyContent: 'center',
  },
  accountDetails: {
    marginLeft: 12,
  },
  username: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  email: {
    fontSize: 13,
    color: colors.textMuted,
    marginTop: 2,
  },
  loginButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    gap: 8,
  },
  loginText: {
    fontSize: 15,
    color: colors.brand,
    fontWeight: '500',
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    gap: 12,
  },
  settingRowDisabled: {
    opacity: 0.5,
  },
  settingInfo: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 15,
    color: colors.text,
    fontWeight: '500',
  },
  settingSubtitle: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 2,
  },
  textDisabled: {
    color: colors.textMuted,
  },
  divider: {
    height: 1,
    backgroundColor: colors.borderDim,
    marginVertical: 8,
  },
  themeOptions: {
    flexDirection: 'row',
    gap: 12,
  },
  themeOption: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: colors.surfaceAlt,
    gap: 6,
  },
  themeOptionActive: {
    backgroundColor: colors.brand + '20',
    borderWidth: 1,
    borderColor: colors.brand,
  },
  themeOptionText: {
    fontSize: 12,
    color: colors.textMuted,
    fontWeight: '500',
  },
  themeOptionTextActive: {
    color: colors.brand,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    gap: 12,
  },
  menuItemText: {
    flex: 1,
    fontSize: 15,
    color: colors.text,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    backgroundColor: colors.error + '15',
    borderRadius: 12,
    gap: 8,
  },
  logoutText: {
    fontSize: 15,
    color: colors.error,
    fontWeight: '600',
  },
  version: {
    textAlign: 'center',
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 8,
  },
});
