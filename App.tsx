import React from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import {
  Inter_300Light,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  useFonts,
} from '@expo-google-fonts/inter';
import { StatusBar } from 'expo-status-bar';
import { AlertCircle, RefreshCw } from 'lucide-react-native';
import { CurrentWeatherCard } from './components/CurrentWeatherCard';
import { DailyForecastCard } from './components/DailyForecastCard';
import { Header } from './components/Header';
import { HourlyChart } from './components/HourlyChart';
import { SunMoonCard } from './components/SunMoonCard';
import { WeatherSkeleton } from './components/WeatherSkeleton';
import { COLORS, FONTS, RADII } from './constants/theme';
import { useGeolocation } from './hooks/useGeolocation';
import { useWeather } from './hooks/useWeather';

export default function App() {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 900;
  const isCompact = width < 600;

  const [fontsLoaded] = useFonts({
    Inter_300Light,
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  const { weather, isLoading, error, selectCity, selectCoordinates, retry } =
    useWeather();
  const { isLocating, geoError, getCurrentLocation, clearGeoError } =
    useGeolocation();

  const handleUseCurrentLocation = async () => {
    const coords = await getCurrentLocation();
    if (coords) {
      selectCoordinates(coords.latitude, coords.longitude, coords.label);
    }
  };

  if (!fontsLoaded) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.pageContainer}>
          <WeatherSkeleton isDesktop={isDesktop} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.pageContainer}>
          <Header
            isDesktop={isDesktop}
            onSelectCity={(city) => {
              clearGeoError();
              selectCity(city);
            }}
            onUseCurrentLocation={handleUseCurrentLocation}
            isLocating={isLocating}
          />

          {geoError && (
            <Pressable onPress={clearGeoError} style={styles.bannerError}>
              <AlertCircle size={16} color={COLORS.errorText} />
              <Text style={styles.bannerErrorText}>{geoError}</Text>
            </Pressable>
          )}

          {isLoading ? (
            <WeatherSkeleton isDesktop={isDesktop} />
          ) : error ? (
            <View style={styles.errorCard}>
              <AlertCircle size={28} color={COLORS.errorText} strokeWidth={1.75} />
              <Text style={styles.errorTitle}>Could not load weather</Text>
              <Text style={styles.errorMessage}>{error}</Text>
              <Pressable onPress={retry} style={styles.retryButton}>
                <RefreshCw size={15} color="#FFFFFF" strokeWidth={2} />
                <Text style={styles.retryText}>Try Again</Text>
              </Pressable>
            </View>
          ) : weather ? (
            isDesktop ? (
              <View style={styles.desktopGrid}>
                <View style={styles.leftColumn}>
                  <CurrentWeatherCard weather={weather} isCompact={false} />
                  <HourlyChart hourly={weather.hourly} />
                </View>

                <View style={styles.rightColumn}>
                  <DailyForecastCard daily={weather.daily} />
                  <SunMoonCard
                    sunrise={weather.sun.sunrise}
                    sunset={weather.sun.sunset}
                    currentTime={weather.sun.currentTime}
                  />
                </View>
              </View>
            ) : (
              <View style={styles.mobileStack}>
                <CurrentWeatherCard weather={weather} isCompact={isCompact} />
                <HourlyChart hourly={weather.hourly} />
                <DailyForecastCard daily={weather.daily} />
                <SunMoonCard
                  sunrise={weather.sun.sunrise}
                  sunset={weather.sun.sunset}
                  currentTime={weather.sun.currentTime}
                />
              </View>
            )
          ) : null}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingVertical: 32,
    alignItems: 'center',
  },
  pageContainer: {
    width: '100%',
    maxWidth: 1180,
    gap: 24,
  },
  desktopGrid: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 24,
  },
  leftColumn: {
    flex: 1.85,
    gap: 24,
  },
  rightColumn: {
    flex: 1,
    gap: 24,
  },
  mobileStack: {
    flexDirection: 'column',
    gap: 20,
  },
  bannerError: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.errorBg,
    borderWidth: 1,
    borderColor: COLORS.errorBorder,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  bannerErrorText: {
    fontSize: 13,
    fontFamily: FONTS.medium,
    color: COLORS.errorText,
  },
  errorCard: {
    backgroundColor: COLORS.cardBg,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    borderRadius: RADII.card,
    padding: 40,
    alignItems: 'center',
    gap: 10,
  },
  errorTitle: {
    fontSize: 18,
    fontFamily: FONTS.semiBold,
    color: COLORS.primaryText,
    marginTop: 4,
  },
  errorMessage: {
    fontSize: 14,
    fontFamily: FONTS.regular,
    color: COLORS.secondaryText,
    textAlign: 'center',
  },
  retryButton: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.accentBlue,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: RADII.pill,
  },
  retryText: {
    fontSize: 14,
    fontFamily: FONTS.medium,
    color: '#FFFFFF',
  },
});
