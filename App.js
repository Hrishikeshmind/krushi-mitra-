import React, { useState, useRef } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, SafeAreaView, StatusBar, Dimensions, ScrollView, LayoutAnimation, Platform, UIManager, Animated, Alert, ActivityIndicator, Modal } from 'react-native';
import { supabase } from './lib/supabase';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons, FontAwesome, Feather } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const ONBOARDING_DATA = [
  {
    id: '1',
    title: 'Protection Your Income',
    subtitle: 'Secure your hard-earned harvest against unpredictable market fluctuations with our advanced hedging tools.',
    icon: 'shield-check-outline',
    color: '#059669', // Emerald 600
  },
  {
    id: '2',
    title: 'Learn and Hedge Safety',
    subtitle: 'Master the strategies of risk management. Our platform guides you to make safer, smarter farming decisions.',
    icon: 'book-open-page-variant-outline',
    color: '#2563EB', // Blue 600
  },
  {
    id: '3',
    title: 'AI + Blockchain Security',
    subtitle: 'Experience the future of trust. Powered by transparent Blockchain and intelligent AI for unmatched security.',
    icon: 'robot-outline',
    color: '#7C3AED', // Violet 600
  },
];

const GradientBackground = () => (
  <View style={styles.headerBackground}>
    <LinearGradient
      colors={['#D1FADF', '#DBEAFE', '#FFFFFF']}
      style={styles.gradient}
      start={{ x: 0.5, y: 0 }}
      end={{ x: 0.5, y: 0.8 }}
    />
  </View>
);

const OnboardingScreen = ({ onFinish }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollX = useRef(new Animated.Value(0)).current;
  const slidesRef = useRef(null);

  const viewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems && viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index);
    }
  }).current;

  const viewConfig = useRef({ viewAreaCoveragePercentThreshold: 50 }).current;

  const scrollToNext = () => {
    if (currentIndex < ONBOARDING_DATA.length - 1) {
      slidesRef.current.scrollToIndex({ index: currentIndex + 1 });
    } else {
      onFinish();
    }
  };

  const renderItem = ({ item }) => {
    return (
      <View style={{ width, alignItems: 'center', paddingHorizontal: 40, paddingTop: 100 }}>
        <View style={[styles.iconContainer, { shadowColor: item.color }]}>
          <MaterialCommunityIcons name={item.icon} size={80} color={item.color} />
        </View>
        <Text style={styles.onboardingTitle}>{item.title}</Text>
        <Text style={styles.onboardingSubtitle}>{item.subtitle}</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <GradientBackground />
      <SafeAreaView style={styles.safeArea}>
        <View style={{ flex: 3 }}>
          <Animated.FlatList
            data={ONBOARDING_DATA}
            renderItem={renderItem}
            horizontal
            showsHorizontalScrollIndicator={false}
            pagingEnabled
            bounces={false}
            keyExtractor={(item) => item.id}
            onScroll={Animated.event([{ nativeEvent: { contentOffset: { x: scrollX } } }], {
              useNativeDriver: false,
            })}
            scrollEventThrottle={32}
            onViewableItemsChanged={viewableItemsChanged}
            viewabilityConfig={viewConfig}
            ref={slidesRef}
            getItemLayout={(data, index) => ({
              length: width,
              offset: width * index,
              index,
            })}
          />
        </View>

        <View style={styles.indicatorContainer}>
          {ONBOARDING_DATA.map((_, i) => {
            const inputRange = [(i - 1) * width, i * width, (i + 1) * width];
            const dotWidth = scrollX.interpolate({
              inputRange,
              outputRange: [10, 25, 10],
              extrapolate: 'clamp',
            });
            const opacity = scrollX.interpolate({
              inputRange,
              outputRange: [0.3, 1, 0.3],
              extrapolate: 'clamp',
            });
            return (
              <Animated.View
                style={[styles.dot, { width: dotWidth, opacity }]}
                key={i.toString()}
              />
            );
          })}
        </View>

        <View style={styles.onboardingFooter}>
          <TouchableOpacity onPress={onFinish} style={{ opacity: currentIndex === ONBOARDING_DATA.length - 1 ? 0 : 1 }}>
            <Text style={styles.skipText}>Skip</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.nextButton} onPress={scrollToNext}>
            {currentIndex === ONBOARDING_DATA.length - 1 ? (
              <Text style={styles.nextButtonText}>Get Started</Text>
            ) : (
              <MaterialCommunityIcons name="arrow-right" size={28} color="#FFF" />
            )}
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
};

const roles = [
  { id: 'Farmer', icon: 'tractor', label: 'Farmer' },
  { id: 'FPO', icon: 'warehouse', label: 'FPO' },
  { id: 'Buyer', icon: 'briefcase-account', label: 'Buyer' },
];

// --- FARMER SCREEN COMPONENTS ---

const weatherData = {
  temp: '28°C',
  condition: 'Partly Cloudy',
  location: 'Akola, Maharashtra',
  humidity: '45%'
};



const translations = {
  en: {
    welcome: 'Welcome back,',
    marketHighlights: 'Market Highlights Today',
    pricePrediction: 'AI Price Prediction (10 Days)',
    home: 'Home',
    market: 'Market',
    trade: 'Trade',
    fpo: 'FPO',
    learn: 'Learning',
    profile: 'Profile',
    selectLanguage: 'Select Language',
    logout: 'Logout',
    editProfile: 'Edit Profile',
    language: 'Language / भाषा',
    notifications: 'Notifications',
    privacy: 'Privacy & Security',
    help: 'Help Center',
    forecast: 'Forecast for',
    aiInsight: 'AI Insight',
    aiInsightText: 'AI expects an upward trend for {crop} this week due to high demand.',
  },
  mr: { // Marathi
    welcome: 'परत स्वागत आहे,',
    marketHighlights: 'आजचे बाजार भाव',
    pricePrediction: 'AI किंमत अंदाज (१० दिवस)',
    home: 'होम',
    market: 'बाजार',
    trade: 'व्यापार',
    fpo: 'FPO',
    learn: 'शिका',
    profile: 'प्रोफाइल',
    selectLanguage: 'भाषा निवडा',
    logout: 'बाहेर पडा',
    editProfile: 'प्रोफाइल संपादित करा',
    language: 'भाषा',
    notifications: 'सूचना',
    privacy: 'गोपनीयता आणि सुरक्षा',
    help: 'मदत केंद्र',
    forecast: 'अंदाज: ',
    aiInsight: 'AI विश्लेषण',
    aiInsightText: '{crop} साठी या आठवड्यात जास्त मागणीमुळे भाव वाढण्याची शक्यता आहे.',
  },
  hi: { // Hindi
    welcome: 'वापसी पर स्वागत है,',
    marketHighlights: 'आज के बाजार भाव',
    pricePrediction: 'AI मूल्य भविष्यवाणी (10 दिन)',
    home: 'होम',
    market: 'बाज़ार',
    trade: 'व्यापार',
    fpo: 'FPO',
    learn: 'सीखें',
    profile: 'प्रोफाइल',
    selectLanguage: 'भाषा चुनें',
    logout: 'लॉग आउट',
    editProfile: 'प्रोफाइल बदलें',
    language: 'भाषा',
    notifications: 'सूचनाएं',
    privacy: 'गोपनीयता और सुरक्षा',
    help: 'सहायता केंद्र',
    forecast: 'पूर्वानुमान: ',
    aiInsight: 'AI अंतर्दृष्टि',
    aiInsightText: 'उच्च मांग के कारण इस सप्ताह {crop} के लिए ऊपर की ओर रुझान की उम्मीद है।',
  },
  te: { // Telugu
    welcome: 'స్వాగతం,',
    marketHighlights: 'నేటి మార్కెట్ ముఖ్యాంశాలు',
    pricePrediction: 'AI ధర అంచనా (10 రోజులు)',
    home: 'హోమ్',
    market: 'మార్కెట్',
    trade: 'వాణిజ్యం',
    fpo: 'FPO',
    learn: 'నేర్చుకోండి',
    profile: 'ప్రొఫైల్',
    selectLanguage: 'భాషను ఎంచుకోండి',
    logout: 'లాగౌట్',
    editProfile: 'ప్రొఫైల్ సవరించండి',
    language: 'భాష',
    notifications: 'నోటిఫికేషన్లు',
    privacy: 'గోప్యత & భద్రత',
    help: 'సహాయ కేంద్రం',
    forecast: 'అంచనా: ',
    aiInsight: 'AI ఊహ',
    aiInsightText: 'అధిక డిమాండ్ కారణంగా ఈ వారం {crop} ధర పెరిగే అవకాశం ఉంది.',
  },
  ta: { // Tamil
    welcome: 'நல்வரவு,',
    marketHighlights: 'இன்றைய சந்தை நிலவரம்',
    pricePrediction: 'AI விலை கணிப்பு (10 நாட்கள்)',
    home: 'முகப்பு',
    market: 'சந்தை',
    trade: 'வர்த்தகம்',
    fpo: 'FPO',
    learn: 'கற்க',
    profile: 'சுயவிவரம்',
    selectLanguage: 'மொழியைத் தேர்ந்தெடுக்கவும்',
    logout: 'வெளியேறு',
    editProfile: 'சுயவிவரத்தைத் திருத்து',
    language: 'மொழி',
    notifications: 'அறிவிப்புகள்',
    privacy: 'தனியுரிமை & பாதுகாப்பு',
    help: 'உதவி மையம்',
    forecast: 'முன்னறிவிப்பு: ',
    aiInsight: 'AI நுண்ணறிவு',
    aiInsightText: 'அதிக தேவை காரணமாக இந்த வாரம் {crop} விலை உயரும் என எதிர்பார்க்கப்படுகிறது.',
  },
  kn: { // Kannada
    welcome: 'ಸ್ವಾಗತ,',
    marketHighlights: 'ಇಂದಿನ ಮಾರುಕಟ್ಟೆ ಮುಖ್ಯಾಂಶಗಳು',
    pricePrediction: 'AI ಬೆಲೆ ಮುನ್ಸೂಚನೆ (10 ದಿನಗಳು)',
    home: 'ಮುಖಪುಟ',
    market: 'ಮಾರುಕಟ್ಟೆ',
    trade: 'ವ್ಯಾಪಾರ',
    fpo: 'FPO',
    learn: 'ಕಲಿಯಿರಿ',
    profile: 'ಪ್ರೊಫೈಲ್',
    selectLanguage: 'ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
    logout: 'ಲಾಗ್ ಔಟ್',
    editProfile: 'ಪ್ರೊಫೈಲ್ ಎಡಿಟ್ ಮಾಡಿ',
    language: 'ಭಾಷೆ',
    notifications: 'ಸೂಚನೆಗಳು',
    privacy: 'ಗೌಪ್ಯತೆ ಮತ್ತು ಭದ್ರತೆ',
    help: 'ಸಹಾಯ ಕೇಂದ್ರ',
    forecast: 'ಮುನ್ಸೂಚನೆ: ',
    aiInsight: 'AI ಒಳನೋಟ',
    aiInsightText: 'ಹೆಚ್ಚಿನ ಬೇಡಿಕೆಯಿಂದಾಗಿ ಈ ವಾರ {crop} ಬೆಲೆ ಏರಿಕೆಯಾಗುವ ನಿರೀಕ್ಷೆಯಿದೆ.',
  }
};

const LanguageContext = React.createContext();

const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en');

  const t = (key, params = {}) => {
    let text = translations[language][key] || translations['en'][key] || key;
    Object.keys(params).forEach(param => {
      text = text.replace(`{${param}}`, params[param]);
    });
    return text;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

const useLanguage = () => React.useContext(LanguageContext);

const HomeScreen = () => {
  const { t } = useLanguage();
  const [predictionCrop, setPredictionCrop] = useState('Soybean');

  const crops = ['Soybean', 'Cotton', 'Wheat', 'Chana', 'Maize'];

  const predictions = {
    'Soybean': [
      { day: 'Today', price: '₹5,400', trend: 'up' },
      { day: 'Tomorrow', price: '₹5,420', trend: 'up' },
      { day: 'Day 3', price: '₹5,450', trend: 'up' },
      { day: 'Day 4', price: '₹5,430', trend: 'down' },
      { day: 'Day 5', price: '₹5,480', trend: 'up' },
      { day: 'Day 6', price: '₹5,500', trend: 'up' },
      { day: 'Day 7', price: '₹5,520', trend: 'up' },
      { day: 'Day 8', price: '₹5,510', trend: 'down' },
      { day: 'Day 9', price: '₹5,550', trend: 'up' },
      { day: 'Day 10', price: '₹5,600', trend: 'up' },
    ],
    'Cotton': [
      { day: 'Today', price: '₹6,850', trend: 'up' },
      { day: 'Tomorrow', price: '₹6,900', trend: 'up' },
      { day: 'Day 3', price: '₹6,950', trend: 'up' },
      { day: 'Day 4', price: '₹7,000', trend: 'up' },
      { day: 'Day 5', price: '₹6,980', trend: 'down' },
      { day: 'Day 6', price: '₹7,100', trend: 'up' },
      { day: 'Day 7', price: '₹7,150', trend: 'up' },
      { day: 'Day 8', price: '₹7,200', trend: 'up' },
      { day: 'Day 9', price: '₹7,180', trend: 'down' },
      { day: 'Day 10', price: '₹7,250', trend: 'up' },
    ],
    // Default fallback for others
    'default': [
      { day: 'Today', price: '₹2,350', trend: 'up' },
      { day: 'Tomorrow', price: '₹2,360', trend: 'up' },
      { day: 'Day 3', price: '₹2,355', trend: 'down' },
      { day: 'Day 4', price: '₹2,370', trend: 'up' },
      { day: 'Day 5', price: '₹2,380', trend: 'up' },
      { day: 'Day 6', price: '₹2,390', trend: 'up' },
      { day: 'Day 7', price: '₹2,400', trend: 'up' },
      { day: 'Day 8', price: '₹2,410', trend: 'up' },
      { day: 'Day 9', price: '₹2,405', trend: 'down' },
      { day: 'Day 10', price: '₹2,420', trend: 'up' },
    ]
  };

  const currentData = predictions[predictionCrop] || predictions['default'];

  return (
    <ScrollView contentContainerStyle={styles.screenScroll} showsVerticalScrollIndicator={false}>
      {/* Welcome Section */}
      <View style={styles.homeHeader}>
        <View>
          <Text style={styles.greetingSub}>Welcome back,</Text>
          <Text style={styles.greetingMain}>Ramesh Kumar</Text>
        </View>
        <View style={styles.headerLeafContainer}>
          <MaterialCommunityIcons name="leaf" size={24} color="#16A34A" />
        </View>
      </View>

      {/* Weather Card */}
      <View style={styles.weatherCard}>
        <LinearGradient
          colors={['#059669', '#10B981']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.weatherGradient}
        >
          <View style={styles.weatherRow}>
            <View>
              <Text style={styles.weatherTemp}>{weatherData.temp}</Text>
              <Text style={styles.weatherLocation}>
                <Feather name="map-pin" size={14} color="#D1FAE5" /> {weatherData.location}
              </Text>
            </View>
            <MaterialCommunityIcons name="weather-partly-cloudy" size={48} color="#FFFFFF" />
          </View>
          <View style={styles.weatherFooter}>
            <Text style={styles.weatherCondition}>{weatherData.condition}</Text>
            <Text style={styles.weatherDetail}>Humidity: {weatherData.humidity}</Text>
          </View>
        </LinearGradient>
      </View>

      {/* Market Highlights */}
      <Text style={styles.sectionTitle}>Market Highlights Today</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.highlightsScroll}>
        {[
          { id: 1, crop: 'Soybean', price: '₹5,400', trend: 'up' },
          { id: 2, crop: 'Cotton', price: '₹6,850', trend: 'up' },
          { id: 3, crop: 'Chana', price: '₹4,900', trend: 'down' },
        ].map((item) => (
          <View key={item.id} style={styles.highlightCard}>
            <View style={styles.highlightHeader}>
              <Text style={styles.highlightCrop}>{item.crop}</Text>
              <Feather
                name={item.trend === 'up' ? 'trending-up' : 'trending-down'}
                size={16}
                color={item.trend === 'up' ? '#16A34A' : '#DC2626'}
              />
            </View>
            <Text style={styles.highlightPrice}>{item.price}</Text>
            <Text style={[styles.highlightChange, { color: item.trend === 'up' ? '#16A34A' : '#DC2626' }]}>
              {item.trend === 'up' ? '+1.2%' : '-0.5%'}
            </Text>
          </View>
        ))}
      </ScrollView>

      {/* Price Prediction Section */}
      <Text style={styles.sectionTitle}>AI Price Prediction (10 Days)</Text>

      {/* Crop Selector */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.cropSelectorScroll}>
        {crops.map((crop) => (
          <TouchableOpacity
            key={crop}
            style={[styles.cropChip, predictionCrop === crop && styles.cropChipActive]}
            onPress={() => setPredictionCrop(crop)}
          >
            <Text style={[styles.cropChipText, predictionCrop === crop && styles.cropChipTextActive]}>{crop}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Prediction Chart/List */}
      <View style={styles.predictionContainer}>
        <View style={styles.predictionHeader}>
          <Text style={styles.predictionTitle}>Forecast for {predictionCrop}</Text>
          <MaterialCommunityIcons name="chart-line" size={20} color="#059669" />
        </View>

        <View style={styles.predictionList}>
          {currentData.map((item, index) => (
            <View key={index} style={styles.predictionItem}>
              <Text style={styles.predictionDay}>{item.day}</Text>
              <View style={styles.predictionRight}>
                <Text style={styles.predictionPrice}>{item.price}</Text>
                <Feather
                  name={item.trend === 'up' ? 'arrow-up-right' : 'arrow-down-right'}
                  size={16}
                  color={item.trend === 'up' ? '#16A34A' : '#DC2626'}
                />
              </View>
            </View>
          ))}
        </View>

        <View style={styles.aiInsightBox}>
          <MaterialCommunityIcons name="robot" size={18} color="#059669" style={{ marginRight: 8 }} />
          <Text style={styles.aiInsightText}>
            AI expects an upward trend for {predictionCrop} this week due to high demand.
          </Text>
        </View>
      </View>

      <View style={{ height: 100 }} />
    </ScrollView>
  );
};

const MarketScreen = () => (
  <ScrollView contentContainerStyle={styles.screenScroll} showsVerticalScrollIndicator={false}>
    <Text style={styles.headerTitle}>Market Prices</Text>

    {/* Search & Filter */}
    <View style={styles.searchContainer}>
      <Feather name="search" size={20} color="#9CA3AF" />
      <TextInput placeholder="Search commodity..." style={styles.searchInput} placeholderTextColor="#9CA3AF" />
    </View>

    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
      {['All', 'Grains', 'Vegetables', 'Pulses', 'Spices'].map((filter, index) => (
        <TouchableOpacity key={index} style={[styles.filterChip, index === 0 && styles.filterChipActive]}>
          <Text style={[styles.filterText, index === 0 && styles.filterTextActive]}>{filter}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>

    {/* Commodity List */}
    <View style={styles.commodityList}>
      {[
        { id: 1, name: 'Wheat (Lokwan)', price: '₹2,350', unit: 'Qtl', change: '+15', up: true },
        { id: 2, name: 'Soybean (Yellow)', price: '₹5,420', unit: 'Qtl', change: '+40', up: true },
        { id: 3, name: 'Tur (Red)', price: '₹9,100', unit: 'Qtl', change: '-25', up: false },
        { id: 4, name: 'Onion (Red)', price: '₹1,200', unit: 'Qtl', change: '+100', up: true },
        { id: 5, name: 'Maize', price: '₹1,950', unit: 'Qtl', change: '-10', up: false },
      ].map((item) => (
        <View key={item.id} style={styles.commodityCard}>
          <View style={styles.commodityInfo}>
            <View style={styles.commodityIcon}>
              <Text style={styles.commodityIconText}>{item.name[0]}</Text>
            </View>
            <View>
              <Text style={styles.commodityName}>{item.name}</Text>
              <Text style={styles.commodityUnit}>Per {item.unit}</Text>
            </View>
          </View>
          <View style={styles.commodityPriceContainer}>
            <Text style={styles.commodityPrice}>{item.price}</Text>
            <View style={[styles.trendBadge, { backgroundColor: item.up ? '#DCFCE7' : '#FEE2E2' }]}>
              <Feather name={item.up ? 'trending-up' : 'trending-down'} size={12} color={item.up ? '#16A34A' : '#DC2626'} />
              <Text style={[styles.trendText, { color: item.up ? '#16A34A' : '#DC2626' }]}>{item.change}</Text>
            </View>
          </View>
        </View>
      ))}
    </View>
    <View style={{ height: 100 }} />
  </ScrollView>
);

const TradeScreen = () => (
  <ScrollView contentContainerStyle={styles.screenScroll} showsVerticalScrollIndicator={false}>
    <Text style={styles.headerTitle}>Trade & Contracts</Text>

    <View style={styles.tradeActions}>
      <TouchableOpacity style={[styles.tradeBtn, { backgroundColor: '#059669' }]}>
        <MaterialCommunityIcons name="arrow-up-bold" size={24} color="#FFF" />
        <Text style={styles.tradeBtnText}>Sell Crop</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.tradeBtn, { backgroundColor: '#2563EB' }]}>
        <MaterialCommunityIcons name="arrow-down-bold" size={24} color="#FFF" />
        <Text style={styles.tradeBtnText}>Buy Input</Text>
      </TouchableOpacity>
    </View>

    <View style={styles.activeContracts}>
      <Text style={styles.sectionTitle}>Active Contracts</Text>
      <View style={styles.contractCard}>
        <View style={styles.contractHeader}>
          <Text style={styles.contractTitle}>Soybean Delivery</Text>
          <View style={styles.statusBadge}>
            <Text style={styles.statusText}>Pending</Text>
          </View>
        </View>
        <Text style={styles.contractDetail}>ID: #CN-2024-889</Text>
        <View style={styles.contractRow}>
          <Text style={styles.contractValueLabel}>Qty: 50 Qtl</Text>
          <Text style={styles.contractValue}>₹ 2,70,000</Text>
        </View>
        <View style={styles.progressBarBg}>
          <View style={[styles.progressBarFill, { width: '60%' }]} />
        </View>
        <Text style={styles.progressText}>FPO Confirmation Pending</Text>
      </View>
    </View>

    <View style={styles.historyList}>
      <Text style={styles.sectionTitle}>Recent History</Text>
      {[1, 2, 3].map((i) => (
        <View key={i} style={styles.historyItem}>
          <View style={styles.historyLeft}>
            <View style={styles.historyIcon}>
              <Feather name="check" size={16} color="#059669" />
            </View>
            <View>
              <Text style={styles.historyTitle}>Sold Wheat to FPO</Text>
              <Text style={styles.historyDate}>Yesterday, 2:30 PM</Text>
            </View>
          </View>
          <Text style={styles.historyAmount}>+ ₹1,20,000</Text>
        </View>
      ))}
    </View>

    <TouchableOpacity style={styles.floatingTradeBtn}>
      <MaterialCommunityIcons name="plus" size={32} color="#FFF" />
    </TouchableOpacity>
    <View style={{ height: 100 }} />
  </ScrollView>
);

const LearnScreen = () => (
  <ScrollView contentContainerStyle={styles.screenScroll} showsVerticalScrollIndicator={false}>
    <Text style={styles.headerTitle}>Learn & Grow</Text>

    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.courseFilterScroll}>
      {['All', 'Video', 'Articles', 'Schemes'].map((t, i) => (
        <View key={i} style={[styles.courseFilter, i === 0 && styles.courseFilterActive]}>
          <Text style={[styles.courseFilterText, i === 0 && styles.courseFilterTextActive]}>{t}</Text>
        </View>
      ))}
    </ScrollView>

    <View style={styles.coursesGrid}>
      {[
        { id: 1, title: 'Modern Irrigation', type: 'Video', dur: '12 min', color: '#E0F2FE' },
        { id: 2, title: 'Soil Testing Guide', type: 'Article', dur: '5 min Read', color: '#DCFCE7' },
        { id: 3, title: 'Govt Subsidies 2024', type: 'Scheme', dur: 'Info', color: '#FEF3C7' },
        { id: 4, title: 'Organic Pesticides', type: 'Video', dur: '8 min', color: '#FAE8FF' },
      ].map((item) => (
        <View key={item.id} style={styles.courseCard}>
          <View style={[styles.courseThumbnail, { backgroundColor: item.color }]}>
            <MaterialCommunityIcons name="play-circle-outline" size={40} color="#374151" opacity={0.5} />
          </View>
          <View style={styles.courseInfo}>
            <View style={styles.courseTag}>
              <Text style={styles.courseTagText}>{item.type}</Text>
            </View>
            <Text style={styles.courseTitle}>{item.title}</Text>
            <Text style={styles.courseDur}>{item.dur}</Text>
          </View>
        </View>
      ))}
    </View>
    <View style={{ height: 100 }} />
  </ScrollView>
);

const ProfileScreen = ({ onLogout }) => {
  const { language, setLanguage, t } = useLanguage();
  const [modalVisible, setModalVisible] = useState(false);

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'हिंदी (Hindi)' },
    { code: 'mr', name: 'मराठी (Marathi)' },
    { code: 'te', name: 'తెలుగు (Telugu)' },
    { code: 'ta', name: 'தமிழ் (Tamil)' },
    { code: 'kn', name: 'ಕನ್ನಡ (Kannada)' },
  ];

  return (
    <ScrollView contentContainerStyle={styles.screenScroll} showsVerticalScrollIndicator={false}>
      <Text style={styles.headerTitle}>{t('profile')}</Text>

      <View style={styles.profileHeader}>
        <View style={styles.avatarContainer}>
          <Text style={styles.avatarText}>RK</Text>
        </View>
        <Text style={styles.profileName}>Ramesh Kumar</Text>
        <Text style={styles.profileRole}>Farmer • ID: 88291</Text>
      </View>

      <View style={styles.settingsList}>
        {[
          { icon: 'account-cog-outline', label: 'editProfile', key: 'editProfile' },
          { icon: 'translate', label: 'language', key: 'language', action: () => setModalVisible(true) },
          { icon: 'bell-outline', label: 'notifications', key: 'notifications' },
          { icon: 'shield-lock-outline', label: 'privacy', key: 'privacy' },
          { icon: 'help-circle-outline', label: 'help', key: 'help' },
        ].map((item, i) => (
          <TouchableOpacity key={i} style={styles.settingItem} onPress={item.action}>
            <View style={styles.settingLeft}>
              <View style={styles.settingIconBox}>
                <MaterialCommunityIcons name={item.icon} size={22} color="#4B5563" />
              </View>
              <Text style={styles.settingLabel}>{t(item.key) || item.label}</Text>
            </View>
            <Feather name="chevron-right" size={20} color="#9CA3AF" />
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.logoutBtn} onPress={onLogout}>
        <MaterialCommunityIcons name="logout" size={20} color="#FFF" />
        <Text style={styles.logoutText}>{t('logout')}</Text>
      </TouchableOpacity>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>{t('selectLanguage')}</Text>
            {languages.map((lang) => (
              <TouchableOpacity
                key={lang.code}
                style={[
                  styles.languageOption,
                  language === lang.code && styles.languageOptionActive
                ]}
                onPress={() => {
                  setLanguage(lang.code);
                  setModalVisible(false);
                }}
              >
                <Text style={[
                  styles.languageText,
                  language === lang.code && styles.languageTextActive
                ]}>{lang.name}</Text>
                {language === lang.code && <Feather name="check" size={20} color="#059669" />}
              </TouchableOpacity>
            ))}
            <TouchableOpacity style={styles.closeButton} onPress={() => setModalVisible(false)}>
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <View style={{ height: 100 }} />
    </ScrollView>
  );
};
// --- FPO Screens ---

const FPOHomeScreen = () => (
  <ScrollView contentContainerStyle={styles.screenScroll} showsVerticalScrollIndicator={false}>
    <View style={styles.header}>
      <Text style={styles.headerTitle}>FPO Dashboard</Text>
    </View>

    {/* Stats Row */}
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 }}>
      <View style={[styles.statCard, { backgroundColor: '#ECFDF5' }]}>
        <Text style={styles.statLabel}>Members</Text>
        <Text style={[styles.statValue, { color: '#059669' }]}>350</Text>
        <Feather name="users" size={20} color="#059669" style={styles.statIcon} />
      </View>
      <View style={[styles.statCard, { backgroundColor: '#EFF6FF' }]}>
        <Text style={styles.statLabel}>Contracts</Text>
        <Text style={[styles.statValue, { color: '#2563EB' }]}>12</Text>
        <Feather name="file-text" size={20} color="#2563EB" style={styles.statIcon} />
      </View>
    </View>

    {/* Recent Activities */}
    <Text style={styles.sectionTitle}>Recent Activities</Text>
    {['New Member Added: Ramesh Kumar', 'Contract #402 Approved', 'Market Price Alert Sent'].map((act, i) => (
      <View key={i} style={styles.activityCard}>
        <View style={styles.activityDot} />
        <Text style={styles.activityText}>{act}</Text>
      </View>
    ))}
  </ScrollView>
);

const MembersScreen = () => (
  <ScrollView contentContainerStyle={styles.screenScroll} showsVerticalScrollIndicator={false}>
    <View style={styles.header}>
      <Text style={styles.headerTitle}>Members Directory</Text>
    </View>
    <View style={styles.searchContainer}>
      <Feather name="search" size={20} color="#9CA3AF" />
      <TextInput placeholder="Search members..." style={styles.searchInput} placeholderTextColor="#9CA3AF" />
    </View>
    {[1, 2, 3, 4, 5].map((i) => (
      <View key={i} style={styles.memberCard}>
        <View style={styles.memberAvatar}>
          <Text style={styles.memberInitials}>M{i}</Text>
        </View>
        <View style={styles.memberInfo}>
          <Text style={styles.memberName}>Member Name {i}</Text>
          <Text style={styles.memberLocation}>Village, District</Text>
        </View>
        <TouchableOpacity style={styles.callBtn}>
          <Feather name="phone" size={18} color="#059669" />
        </TouchableOpacity>
      </View>
    ))}
  </ScrollView>
);

const FPOContractsScreen = () => (
  <TradeScreen /> // Reusing Trade Screen for now as it's similar (listing contracts)
);

const AnalyticsScreen = () => (
  <ScrollView contentContainerStyle={styles.screenScroll} showsVerticalScrollIndicator={false}>
    <View style={styles.header}>
      <Text style={styles.headerTitle}>Analytics & AI</Text>
    </View>

    <View style={styles.chartCard}>
      <Text style={styles.chartTitle}>Crop Yield Prediction (AI)</Text>
      <View style={{ height: 150, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F9FAFB', borderRadius: 12, marginTop: 12 }}>
        <Text style={{ color: '#9CA3AF' }}>AI Prediction Chart Placeholder</Text>
        <Feather name="bar-chart" size={40} color="#D1D5DB" style={{ marginTop: 8 }} />
      </View>
      <Text style={styles.aiInsight}>AI Insight: Yield expected to increase by 15% this season due to favorable weather.</Text>
    </View>

    <View style={styles.chartCard}>
      <Text style={styles.chartTitle}>Revenue Growth</Text>
      <View style={{ height: 150, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F9FAFB', borderRadius: 12, marginTop: 12 }}>
        <Text style={{ color: '#9CA3AF' }}>Revenue Chart Placeholder</Text>
        <Feather name="trending-up" size={40} color="#D1D5DB" style={{ marginTop: 8 }} />
      </View>
    </View>
  </ScrollView>
);

const FPOMainScreen = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState('Home');

  const renderContent = () => {
    switch (activeTab) {
      case 'Home': return <FPOHomeScreen />;
      case 'Members': return <MembersScreen />;
      case 'Contracts': return <FPOContractsScreen />;
      case 'Analytics': return <AnalyticsScreen />;
      case 'Profile': return <ProfileScreen onLogout={onLogout} />;
      default: return <FPOHomeScreen />;
    }
  };

  return (
    <View style={styles.container}>
      <GradientBackground />
      <SafeAreaView style={styles.safeArea}>
        {renderContent()}

        {/* FPO Bottom Nav Bar - Emerald Glass */}
        <View style={styles.bottomNavContainer}>
          <LinearGradient
            colors={['rgba(6, 95, 70, 0.9)', 'rgba(16, 185, 129, 0.7)']}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={styles.bottomNavBar}
          >
            {[
              { id: 'Home', icon: 'home', label: 'Home' },
              { id: 'Members', icon: 'users', label: 'Members' },
              { id: 'Contracts', icon: 'file-text', label: 'Contracts' },
              { id: 'Analytics', icon: 'pie-chart', label: 'Analytics' },
              { id: 'Profile', icon: 'user', label: 'Profile' },
            ].map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <TouchableOpacity
                  key={tab.id}
                  onPress={() => setActiveTab(tab.id)}
                  style={[styles.navItem, isActive && styles.navItemActive]}
                  activeOpacity={0.8}
                >
                  {isActive ? (
                    <Animated.View style={styles.activeTabCircle}>
                      <Feather name={tab.icon} size={24} color="#059669" strokeWidth={2.5} />
                    </Animated.View>
                  ) : (
                    <Feather name={tab.icon} size={24} color="#FFFFFF" strokeWidth={2} />
                  )}
                </TouchableOpacity>
              );
            })}
          </LinearGradient>
        </View>
      </SafeAreaView>
    </View>
  );
};

// --- Buyer Screens ---

const BuyerHomeScreen = () => (
  <ScrollView contentContainerStyle={styles.screenScroll} showsVerticalScrollIndicator={false}>
    <View style={styles.header}>
      <Text style={styles.headerTitle}>Buyer Dashboard</Text>
    </View>

    {/* Stats Row */}
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 }}>
      <View style={[styles.statCard, { backgroundColor: '#EFF6FF' }]}>
        <Text style={styles.statLabel}>Active Orders</Text>
        <Text style={[styles.statValue, { color: '#2563EB' }]}>8</Text>
        <Feather name="shopping-cart" size={20} color="#2563EB" style={styles.statIcon} />
      </View>
      <View style={[styles.statCard, { backgroundColor: '#ECFDF5' }]}>
        <Text style={styles.statLabel}>Total Vol (Qtl)</Text>
        <Text style={[styles.statValue, { color: '#059669' }]}>450</Text>
        <Feather name="layers" size={20} color="#059669" style={styles.statIcon} />
      </View>
    </View>

    {/* Recent Activities */}
    <Text style={styles.sectionTitle}>Recent Procurement</Text>
    {['Order #B-405: 50 Qtl Soybean confirmed', 'Contract #C-901: Payment Processed', 'New Offer from FPO: Wheat @ 2200'].map((act, i) => (
      <View key={i} style={styles.activityCard}>
        <View style={[styles.activityDot, { backgroundColor: '#2563EB' }]} />
        <Text style={styles.activityText}>{act}</Text>
      </View>
    ))}
  </ScrollView>
);

const BuyerContractsScreen = () => (
  <TradeScreen /> // Reusing Trade Screen
);

const BuyerAnalyticsScreen = () => (
  <ScrollView contentContainerStyle={styles.screenScroll} showsVerticalScrollIndicator={false}>
    <View style={styles.header}>
      <Text style={styles.headerTitle}>Procurement Analytics</Text>
    </View>

    <View style={styles.chartCard}>
      <Text style={styles.chartTitle}>Spending Trends</Text>
      <View style={{ height: 150, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F9FAFB', borderRadius: 12, marginTop: 12 }}>
        <Text style={{ color: '#9CA3AF' }}>Spending Chart Placeholder</Text>
        <Feather name="bar-chart-2" size={40} color="#D1D5DB" style={{ marginTop: 8 }} />
      </View>
    </View>

    <View style={styles.chartCard}>
      <Text style={styles.chartTitle}>Crop Distribution</Text>
      <View style={{ height: 150, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F9FAFB', borderRadius: 12, marginTop: 12 }}>
        <Text style={{ color: '#9CA3AF' }}>Pie Chart Placeholder</Text>
        <Feather name="pie-chart" size={40} color="#D1D5DB" style={{ marginTop: 8 }} />
      </View>
    </View>
  </ScrollView>
);

const BuyerMainScreen = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState('Home');

  const renderContent = () => {
    switch (activeTab) {
      case 'Home': return <BuyerHomeScreen />;
      case 'Contracts': return <BuyerContractsScreen />;
      case 'Analytics': return <BuyerAnalyticsScreen />;
      case 'Profile': return <ProfileScreen onLogout={onLogout} />;
      default: return <BuyerHomeScreen />;
    }
  };

  return (
    <View style={styles.container}>
      <GradientBackground />
      <SafeAreaView style={styles.safeArea}>
        {renderContent()}

        {/* Buyer Bottom Nav Bar - Emerald Glass (Consistent Theme) */}
        <View style={styles.bottomNavContainer}>
          <LinearGradient
            colors={['rgba(6, 95, 70, 0.9)', 'rgba(16, 185, 129, 0.7)']}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={styles.bottomNavBar}
          >
            {[
              { id: 'Home', icon: 'home', label: 'Home' },
              { id: 'Contracts', icon: 'file-text', label: 'Contracts' },
              { id: 'Analytics', icon: 'pie-chart', label: 'Analytics' },
              { id: 'Profile', icon: 'user', label: 'Profile' },
            ].map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <TouchableOpacity
                  key={tab.id}
                  onPress={() => setActiveTab(tab.id)}
                  style={[styles.navItem, isActive && styles.navItemActive]}
                  activeOpacity={0.8}
                >
                  {isActive ? (
                    <Animated.View style={styles.activeTabCircle}>
                      <Feather name={tab.icon} size={24} color="#059669" strokeWidth={2.5} />
                    </Animated.View>
                  ) : (
                    <Feather name={tab.icon} size={24} color="#FFFFFF" strokeWidth={2} />
                  )}
                </TouchableOpacity>
              );
            })}
          </LinearGradient>
        </View>
      </SafeAreaView>
    </View>
  );
};

// --- New FPO Screen for Farmer ---

const MyFPOTab = () => (
  <View style={styles.tabContent}>
    <View style={styles.fpoHeaderCard}>
      <View style={styles.fpoIconContainer}>
        <MaterialCommunityIcons name="warehouse" size={32} color="#059669" />
      </View>
      <View>
        <Text style={styles.fpoName}>Sahyadri Farmers Producer Co.</Text>
        <Text style={styles.fpoId}>Reg ID: MH-FPO-2024-882</Text>
      </View>
    </View>

    <Text style={styles.sectionTitle}>Crop Targets & Fulfillment</Text>
    <View style={styles.targetCard}>
      <View style={styles.targetHeader}>
        <Text style={styles.targetCrop}>Soybean (Yellow)</Text>
        <Text style={styles.targetStatus}>64% Fulfilled</Text>
      </View>
      <View style={styles.targetRow}>
        <Text style={styles.targetLabel}>Target: 5,000 Qtl</Text>
        <Text style={styles.targetLabel}>Collected: 3,200 Qtl</Text>
      </View>
      <View style={styles.progressBarBg}>
        <View style={[styles.progressBarFill, { width: '64%' }]} />
      </View>
      <Text style={styles.targetFooter}>FPO is actively collecting. Bonus for early delivery.</Text>
    </View>

    <View style={styles.targetCard}>
      <View style={styles.targetHeader}>
        <Text style={styles.targetCrop}>Chana (Chickpea)</Text>
        <Text style={styles.targetStatus}>Pending Start</Text>
      </View>
      <View style={styles.targetRow}>
        <Text style={styles.targetLabel}>Target: 2,000 Qtl</Text>
        <Text style={styles.targetLabel}>Collected: 0 Qtl</Text>
      </View>
      <View style={styles.progressBarBg}>
        <View style={[styles.progressBarFill, { width: '0%', backgroundColor: '#9CA3AF' }]} />
      </View>
      <Text style={styles.targetFooter}>Collection starts in 2 weeks.</Text>
    </View>

    <Text style={styles.sectionTitle}>Proposed Contracts</Text>
    <Text style={styles.subtitle}>Review and agree to participate in FPO forward contracts.</Text>

    {[
      { id: 1, title: 'Forward Sale to Cargill', crop: 'Soybean', rate: '₹6,100 / Qtl', delivery: '15 Dec 2024', qty: '500 Qtl' },
      { id: 2, title: 'Option Contract (Call)', crop: 'Cotton', rate: 'Premium ₹50', delivery: 'Jan 2025', qty: '1000 Bales' },
    ].map((contract, index) => (
      <View key={contract.id} style={styles.contractProposalCard}>
        <View style={styles.proposalHeader}>
          <Text style={styles.proposalTitle}>{contract.title}</Text>
          <View style={styles.proposalBadge}>
            <Text style={styles.proposalBadgeText}>New</Text>
          </View>
        </View>
        <View style={styles.proposalDetails}>
          <View style={styles.proposalRow}>
            <MaterialCommunityIcons name="sprout" size={16} color="#6B7280" />
            <Text style={styles.proposalText}>Crop: {contract.crop}</Text>
          </View>
          <View style={styles.proposalRow}>
            <MaterialCommunityIcons name="cash" size={16} color="#6B7280" />
            <Text style={styles.proposalText}>Rate: {contract.rate}</Text>
          </View>
          <View style={styles.proposalRow}>
            <MaterialCommunityIcons name="calendar" size={16} color="#6B7280" />
            <Text style={styles.proposalText}>Delivery: {contract.delivery}</Text>
          </View>
        </View>

        <View style={styles.proposalActions}>
          <TouchableOpacity style={styles.actionBtnOutline}>
            <Text style={styles.actionBtnTextOutline}>Decline</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtnPrimary}>
            <Text style={styles.actionBtnTextPrimary}>Agree & Participate</Text>
          </TouchableOpacity>
        </View>
      </View>
    ))}
    <View style={{ height: 100 }} />
  </View>
);

const JoinFPOTab = () => (
  <View style={styles.tabContent}>
    <Text style={styles.headerTitle}>Join an FPO</Text>
    <Text style={styles.subtitle}>Find and join Farmer Producer Organizations near you to get better rates and market access.</Text>

    <View style={styles.searchContainer}>
      <Feather name="search" size={20} color="#9CA3AF" />
      <TextInput placeholder="Search by Village or Crop..." style={styles.searchInput} placeholderTextColor="#9CA3AF" />
    </View>

    {[
      { id: 1, name: 'Green Valley Farmers Producer Co.', location: 'Akola, MH', members: 450, crop: 'Soybean, Cotton' },
      { id: 2, name: 'Vidarbha Agro FPO', location: 'Amravati, MH', members: 320, crop: 'Oranges, Tur' },
      { id: 3, name: 'Shetkari Vikas Gat', location: 'Washim, MH', members: 150, crop: 'Wheat, Gram' },
    ].map((fpo) => (
      <View key={fpo.id} style={styles.fpoCard}>
        <View style={styles.fpoCardHeader}>
          <View style={styles.fpoCardIcon}>
            <Text style={styles.fpoInitials}>{fpo.name.substring(0, 1)}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.fpoCardName}>{fpo.name}</Text>
            <Text style={styles.fpoCardLocation}>
              <Feather name="map-pin" size={12} color="#6B7280" /> {fpo.location}
            </Text>
          </View>
        </View>
        <View style={styles.fpoCardStats}>
          <Text style={styles.fpoStat}><Text style={{ fontWeight: '700' }}>{fpo.members}</Text> Members</Text>
          <Text style={styles.fpoStat}><Text style={{ fontWeight: '700' }}>Focus:</Text> {fpo.crop}</Text>
        </View>
        <TouchableOpacity style={styles.joinBtn}>
          <Text style={styles.joinBtnText}>View Details & Join</Text>
          <Feather name="arrow-right" size={16} color="#FFF" />
        </TouchableOpacity>
      </View>
    ))}
    <View style={{ height: 100 }} />
  </View>
);

const FPOScreen = () => {
  const [activeSubTab, setActiveSubTab] = useState('MyFPO');

  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.screenScroll} showsVerticalScrollIndicator={false}>
        <View style={styles.fpoSwitcher}>
          <TouchableOpacity
            style={[styles.fpoSwitchItem, activeSubTab === 'MyFPO' && styles.fpoSwitchItemActive]}
            onPress={() => setActiveSubTab('MyFPO')}
          >
            <Text style={[styles.fpoSwitchText, activeSubTab === 'MyFPO' && styles.fpoSwitchTextActive]}>My FPO</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.fpoSwitchItem, activeSubTab === 'JoinFPO' && styles.fpoSwitchItemActive]}
            onPress={() => setActiveSubTab('JoinFPO')}
          >
            <Text style={[styles.fpoSwitchText, activeSubTab === 'JoinFPO' && styles.fpoSwitchTextActive]}>Join FPO</Text>
          </TouchableOpacity>
        </View>

        {activeSubTab === 'MyFPO' ? <MyFPOTab /> : <JoinFPOTab />}
      </ScrollView>
    </View>
  );
};

const FarmerMainScreen = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState('Home');
  const { t } = useLanguage();

  const renderContent = () => {
    switch (activeTab) {
      case 'Home': return <HomeScreen />;
      case 'Market': return <MarketScreen />;
      case 'FPO': return <FPOScreen />;
      case 'Learn': return <LearnScreen />;
      case 'Profile': return <ProfileScreen onLogout={onLogout} />;
      default: return <HomeScreen />;
    }
  };

  return (
    <View style={styles.container}>
      <GradientBackground />
      <SafeAreaView style={styles.safeArea}>
        {renderContent()}

        {/* Custom Bottom Tab Bar */}
        <View style={styles.bottomNavContainer}>
          <LinearGradient
            colors={['rgba(6, 95, 70, 0.9)', 'rgba(16, 185, 129, 0.7)']} // Rich Emerald Green Glass
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={styles.bottomNavBar}
          >
            {[
              { id: 'Home', icon: 'home', label: t('home') },
              { id: 'FPO', icon: 'users', label: t('fpo') },
              { id: 'Learn', icon: 'book-open', label: t('learn') },
              { id: 'Market', icon: 'bar-chart-2', label: t('market') },
              { id: 'Profile', icon: 'user', label: t('profile') },
            ].map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <TouchableOpacity
                  key={tab.id}
                  onPress={() => setActiveTab(tab.id)}
                  style={[styles.navItem, isActive && styles.navItemActive]}
                  activeOpacity={0.8}
                >
                  {isActive ? (
                    <Animated.View style={styles.activeTabCircle}>
                      <Feather name={tab.icon} size={24} color="#059669" strokeWidth={2.5} />
                    </Animated.View>
                  ) : (
                    <Feather name={tab.icon} size={24} color="#FFFFFF" strokeWidth={2} />
                  )}
                </TouchableOpacity>
              );
            })}
          </LinearGradient>
        </View>
      </SafeAreaView>
    </View>
  );
};


const CustomInput = ({ icon, ...props }) => {
  const [isFocused, setIsFocused] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  // Check if it's a password field based on the secureTextEntry prop
  const isPassword = props.secureTextEntry !== undefined;

  return (
    <View style={styles.inputContainer}>
      <Text style={styles.label}>{props.label}</Text>
      <View style={[
        styles.inputWrapper,
        isFocused && styles.inputWrapperFocused
      ]}>
        <TextInput
          style={[
            styles.input,
            Platform.OS === 'web' && { outlineStyle: 'none' }
          ]}
          placeholderTextColor="#9CA3AF"
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...props}
          // If it's a password field, toggle secureTextEntry based on visibility state
          secureTextEntry={isPassword ? !isPasswordVisible : props.secureTextEntry}
        />

        {isPassword ? (
          <TouchableOpacity onPress={() => setIsPasswordVisible(!isPasswordVisible)}>
            <Feather
              name={isPasswordVisible ? "eye" : "eye-off"}
              size={18}
              color={isFocused ? "#059669" : "#9CA3AF"}
              style={styles.inputIcon}
            />
          </TouchableOpacity>
        ) : (
          icon && (
            <Feather
              name={icon}
              size={18}
              color={isFocused ? "#059669" : "#9CA3AF"}
              style={styles.inputIcon}
            />
          )
        )}
      </View>
    </View>
  );
};

const AuthScreen = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [rememberMe, setRememberMe] = useState(false);
  const [selectedRole, setSelectedRole] = useState('Farmer');

  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAuth = async () => {
    if (!email || !password || (!isLogin && (!fullName || !phoneNumber))) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      if (isLogin) {
        const { data: { user }, error } = await supabase.auth.signInWithPassword({
          email: email,
          password: password,
        });
        if (error) throw error;

        // Fetch role from profiles
        const { data: profile } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', user.id)
          .single();

        onLogin(profile?.role || 'Farmer');
      } else {
        const { data, error } = await supabase.auth.signUp({
          email: email,
          password: password,
          options: {
            data: {
              full_name: fullName,
              phone: phoneNumber,
              role: selectedRole,
            },
          },
        });
        if (error) throw error;

        if (data.session) {
          // If email confirmation is disabled, we get a session immediately
          onLogin(selectedRole);
          // Also set the role in state just in case
        } else {
          // Otherwise, ask to verify email
          Alert.alert('Success', 'Please check your email for verification!');
          setIsLogin(true);
        }
      }
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  const toggleScreen = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setIsLogin(!isLogin);
  };

  return (
    <View style={styles.container}>
      <GradientBackground />
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

          {/* Header Section */}
          <View style={styles.header}>
            <Text style={styles.titleLine1}>Welcome</Text>
            <View style={styles.titleRow}>
              <Text style={styles.titleLine2}>To Krushi Mitra</Text>
              <MaterialCommunityIcons name="leaf" size={28} color="#22C55E" style={styles.leafIcon} />
            </View>
            <Text style={styles.subtitle}>
              Enter your credentials to access your account.
            </Text>
          </View>

          {/* Form Section */}
          <View style={styles.form}>

            {/* Role Selector - Only for Sign Up */}
            {!isLogin && (
              <View style={styles.roleSelectorContainer}>
                {roles.map((item) => {
                  const isActive = selectedRole === item.id;
                  return (
                    <TouchableOpacity
                      key={item.id}
                      style={[
                        styles.roleCard,
                        isActive ? styles.roleCardActive : { backgroundColor: '#FFFFFF' }
                      ]}
                      onPress={() => {
                        console.log('Selected Role:', item.id);
                        setSelectedRole(item.id);
                      }}
                      activeOpacity={0.8}
                    >
                      <View style={[
                        styles.roleIconContainer,
                        isActive && styles.roleIconContainerActive
                      ]}>
                        <MaterialCommunityIcons
                          name={item.icon}
                          size={20}
                          color={isActive ? '#FFFFFF' : '#6B7280'}
                        />
                      </View>
                      <Text style={[
                        styles.roleLabel,
                        isActive && styles.roleLabelActive
                      ]}>{item.label}</Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            )}

            {!isLogin && (
              <CustomInput
                label="Full Name"
                placeholder="Ramesh Kumar"
                icon="user"
                value={fullName}
                onChangeText={setFullName}
              />
            )}

            <CustomInput
              label="Phone Number"
              placeholder="+91 98765 43210"
              keyboardType="phone-pad"
              icon="phone"
              value={phoneNumber}
              onChangeText={setPhoneNumber}
            />

            <CustomInput
              label="Email Address"
              placeholder="Uttam@gmail.com"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              icon="mail"
            />

            <CustomInput
              label="Password"
              placeholder="••••••••"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
              icon="eye-off"
            />

            {!isLogin && (
              <CustomInput
                label="Confirm Password"
                placeholder="••••••••"
                secureTextEntry
                icon="eye-off"
              />
            )}

            {isLogin && (
              <View style={styles.footerLinks}>
                <TouchableOpacity
                  style={styles.rememberMeContainer}
                  onPress={() => setRememberMe(!rememberMe)}
                  activeOpacity={0.8}
                >
                  <View style={[styles.checkbox, rememberMe && styles.checkboxChecked]}>
                    {rememberMe && <Feather name="check" size={12} color="#FFFFFF" />}
                  </View>
                  <Text style={styles.rememberMeText}>Remember Me</Text>
                </TouchableOpacity>
                <TouchableOpacity>
                  <Text style={styles.forgotPassword}>Forget Password</Text>
                </TouchableOpacity>
              </View>
            )}

            <TouchableOpacity style={styles.primaryButton} onPress={handleAuth} disabled={loading}>
              {loading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.primaryButtonText}>{isLogin ? 'Login' : 'Sign Up'}</Text>
              )}
            </TouchableOpacity>

          </View>

          {/* Footer Section */}
          <View style={styles.footer}>
            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>Or</Text>
              <View style={styles.dividerLine} />
            </View>

            <View style={styles.socialButtons}>
              <TouchableOpacity style={styles.socialButton}>
                <View style={styles.googleIconCircle}>
                  <FontAwesome name="google" size={18} color="#DB4437" />
                </View>
                <Text style={styles.socialButtonText}>Google</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.socialButton}>
                <View style={styles.facebookIconCircle}>
                  <FontAwesome name="facebook" size={18} color="#FFFFFF" style={{ marginLeft: 1 }} />
                </View>
                <Text style={styles.socialButtonText}>Facebook</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.signupContainer}>
              <Text style={styles.signupText}>
                {isLogin ? 'Don\'t have an Account? ' : 'Already have an Account? '}
              </Text>
              <TouchableOpacity onPress={toggleScreen}>
                <Text style={styles.signupLink}>{isLogin ? 'Sign Up' : 'Login'}</Text>
              </TouchableOpacity>
            </View>
          </View>

        </ScrollView>
      </SafeAreaView>
    </View>
  );
};

const AppContent = () => {
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState('Farmer');

  if (showOnboarding) {
    return <OnboardingScreen onFinish={() => setShowOnboarding(false)} />;
  }

  if (isLoggedIn) {
    if (userRole === 'FPO') {
      return <FPOMainScreen onLogout={() => setIsLoggedIn(false)} />;
    }
    if (userRole === 'Buyer') {
      return <BuyerMainScreen onLogout={() => setIsLoggedIn(false)} />;
    }
    return <FarmerMainScreen onLogout={() => setIsLoggedIn(false)} />;
  }

  return <AuthScreen onLogin={(role) => {
    setUserRole(role || 'Farmer');
    setIsLoggedIn(true);
  }} />;
};

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  headerBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '40%',
    zIndex: 0,
  },
  gradient: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    zIndex: 1,
    paddingTop: Platform.OS === 'android' ? 40 : 0,
  },
  // Onboarding Styles
  iconContainer: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 50,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    ...Platform.select({ android: { elevation: 8 } }),
    borderWidth: 1,
    borderColor: '#F3F4F6'
  },
  onboardingTitle: {
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 16,
    color: '#111827',
    fontFamily: '"SF Pro Display", "Inter", "Poppins", sans-serif',
    letterSpacing: -0.5,
  },
  onboardingSubtitle: {
    fontSize: 16,
    textAlign: 'center',
    color: '#6B7280',
    lineHeight: 24,
    paddingHorizontal: 20,
    fontFamily: '"SF Pro Display", "Inter", "Poppins", sans-serif',
  },
  indicatorContainer: {
    flexDirection: 'row',
    height: 64,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dot: {
    height: 8,
    borderRadius: 4,
    backgroundColor: '#0B0F19',
    marginHorizontal: 4,
  },
  onboardingFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 32,
    paddingBottom: 40,
  },
  skipText: {
    fontSize: 16,
    color: '#6B7280',
    fontWeight: '600',
    fontFamily: '"SF Pro Display", "Inter", "Poppins", sans-serif',
  },
  nextButton: {
    width: 130,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#0B0F19',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    ...Platform.select({ android: { elevation: 5 } }),
    paddingHorizontal: 24,
    minWidth: 60,
  },
  nextButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    fontFamily: '"SF Pro Display", "Inter", "Poppins", sans-serif',
  },
  // Auth Styles
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 28,
    paddingTop: 55,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 35,
    marginTop: 10,
  },
  titleLine1: {
    fontSize: 28,
    fontWeight: '600',
    color: '#000000',
    fontFamily: '"SF Pro Display", "Inter", "Poppins", sans-serif',
    marginBottom: 2,
    letterSpacing: -0.5,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  titleLine2: {
    fontSize: 28,
    fontWeight: '600',
    color: '#000000',
    fontFamily: '"SF Pro Display", "Inter", "Poppins", sans-serif',
    letterSpacing: -0.5,
  },
  leafIcon: {
    marginLeft: 10,
    transform: [{ rotate: '15deg' }],
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 22,
    marginTop: 6,
    fontWeight: '400',
    maxWidth: '85%',
    fontFamily: '"SF Pro Display", "Inter", "Poppins", sans-serif',
  },
  form: {
    width: '100%',
    marginBottom: 20,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
    marginLeft: 4,
    fontFamily: '"SF Pro Display", "Inter", "Poppins", sans-serif',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F3F4F6',
    borderRadius: 24,
    paddingHorizontal: 20,
    height: 54,
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    ...Platform.select({ android: { elevation: 4 } }),
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: '#1F2937',
    fontWeight: '500',
    fontFamily: '"SF Pro Display", "Inter", "Poppins", sans-serif',
  },
  inputIcon: {
    marginLeft: 12,
    opacity: 0.5,
  },
  footerLinks: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    marginTop: 4,
    paddingHorizontal: 4,
  },
  rememberMeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 18,
    height: 18,
    borderWidth: 1.5,
    borderColor: '#D1D5DB',
    borderRadius: 5,
    marginRight: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#059669',
    borderColor: '#059669',
  },
  rememberMeText: {
    fontSize: 13,
    color: '#6B7280',
    fontWeight: '500',
    fontFamily: '"SF Pro Display", "Inter", "Poppins", sans-serif',
  },
  forgotPassword: {
    fontSize: 13,
    color: '#3B82F6',
    fontWeight: '600',
    fontFamily: '"SF Pro Display", "Inter", "Poppins", sans-serif',
  },
  primaryButton: {
    backgroundColor: '#0B0F19',
    borderRadius: 9999,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    ...Platform.select({ android: { elevation: 8 } }),
    marginTop: 10,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    fontFamily: '"SF Pro Display", "Inter", "Poppins", sans-serif',
  },
  footer: {
    marginTop: 24,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 28,
    marginTop: 10,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#F3F4F6',
  },
  dividerText: {
    marginHorizontal: 16,
    color: '#9CA3AF',
    fontSize: 14,
    fontWeight: '500',
    fontFamily: '"SF Pro Display", "Inter", "Poppins", sans-serif',
  },
  socialButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 36,
  },
  socialButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 9999,
    height: 54,
    marginHorizontal: 8,
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    ...Platform.select({ android: { elevation: 2 } }),
  },
  socialButtonText: {
    marginLeft: 10,
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    fontFamily: '"SF Pro Display", "Inter", "Poppins", sans-serif',
  },
  googleIconCircle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  facebookIconCircle: {
    width: 24,
    height: 24,
    backgroundColor: '#1877F2',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 10,
  },
  signupText: {
    color: '#6B7280',
    fontSize: 14,
    fontWeight: '500',
    fontFamily: '"SF Pro Display", "Inter", "Poppins", sans-serif',
  },
  signupLink: {
    color: '#2563EB',
    fontWeight: '700',
    fontSize: 14,
    fontFamily: '"SF Pro Display", "Inter", "Poppins", sans-serif',
  },
  roleSelectorContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
    gap: 8,
  },
  roleCard: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 4,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFFFFF', // Force White
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    ...Platform.select({ android: { elevation: 2 } }),
  },
  roleCardActive: {
    borderColor: '#059669',
    backgroundColor: '#059669', // Emerald Green for Active
    shadowColor: '#059669',
    shadowOpacity: 0.3,
    ...Platform.select({ android: { elevation: 4 } }),
  },
  roleIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  roleIconContainerActive: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  roleLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#4B5563',
    fontFamily: '"SF Pro Display", "Inter", "Poppins", sans-serif',
  },
  roleLabelActive: {
    color: '#FFFFFF',
  },

  inputWrapperFocused: {
    borderColor: '#059669',
    borderWidth: 1.5,
    shadowColor: '#059669',
    shadowOpacity: 0.15,
    shadowRadius: 12,
    ...Platform.select({ android: { elevation: 6 } }),
    backgroundColor: '#FFFFFF',
  },
  // --- NEW STYLES for Farmer Dashboard ---
  screenScroll: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 100, // Space for nav bar
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 20,
    fontFamily: '"SF Pro Display", "Inter", "Poppins", sans-serif',
  },

  // Home Screen
  homeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  greetingSub: { fontSize: 14, color: '#6B7280', fontFamily: '"SF Pro Display", "Inter", "Poppins", sans-serif' },
  greetingMain: { fontSize: 24, fontWeight: '700', color: '#111827', fontFamily: '"SF Pro Display", "Inter", "Poppins", sans-serif' },
  headerLeafContainer: {
    width: 48, height: 48, borderRadius: 24, backgroundColor: '#DCFCE7', alignItems: 'center', justifyContent: 'center'
  },
  weatherCard: {
    borderRadius: 24,
    shadowColor: '#059669', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.15, shadowRadius: 16,
    ...Platform.select({ android: { elevation: 6 } }), marginBottom: 32,
  },
  weatherGradient: { padding: 24, borderRadius: 24 },
  weatherRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 },
  weatherTemp: { fontSize: 42, fontWeight: '700', color: '#FFFFFF' },
  weatherLocation: { color: '#D1FAE5', marginTop: 4, fontFamily: '"SF Pro Display", "Inter", "Poppins", sans-serif' },
  weatherFooter: { borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.2)', paddingTop: 16, flexDirection: 'row', justifyContent: 'space-between' },
  weatherCondition: { color: '#FFFFFF', fontWeight: '600', fontSize: 16 },
  weatherDetail: { color: '#D1FAE5' },

  highlightsScroll: { paddingBottom: 24, paddingLeft: 4 },
  highlightCard: {
    width: 140, backgroundColor: '#FFFFFF', borderRadius: 16, padding: 12, marginRight: 12,
    shadowColor: '#64748B', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 8, ...Platform.select({ android: { elevation: 2 } }),
    borderWidth: 1, borderColor: '#F3F4F6'
  },
  highlightHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  highlightCrop: { fontSize: 13, color: '#4B5563', fontWeight: '600' },
  highlightPrice: { fontSize: 16, fontWeight: '700', color: '#111827', marginBottom: 2 },
  highlightChange: { fontSize: 12, fontWeight: '600' },

  tipCard: {
    flexDirection: 'row', backgroundColor: '#FFFFFF', borderRadius: 20, padding: 16, marginBottom: 16,
    shadowColor: '#64748B', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 6, ...Platform.select({ android: { elevation: 2 } }),
    borderWidth: 1, borderColor: '#F3F4F6', alignItems: 'center',
  },
  tipIconContainer: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#FEF3C7', alignItems: 'center', justifyContent: 'center', marginRight: 16 },
  tipContent: { flex: 1 },
  tipTitle: { fontSize: 15, fontWeight: '600', color: '#111827', marginBottom: 2 },
  tipDesc: { fontSize: 13, color: '#6B7280', lineHeight: 18 },

  // Market Screen
  searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F9FAFB', borderRadius: 16, paddingHorizontal: 16, height: 50, marginBottom: 16, borderWidth: 1, borderColor: '#E5E7EB' },
  searchInput: { flex: 1, marginLeft: 10, fontSize: 15, color: '#111827' },
  filterScroll: { marginBottom: 20 },
  filterChip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: '#F3F4F6', marginRight: 10 },
  filterChipActive: { backgroundColor: '#111827' },
  filterText: { fontSize: 13, color: '#6B7280', fontWeight: '500' },
  filterTextActive: { color: '#FFFFFF' },
  commodityList: { paddingBottom: 20 },
  commodityCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#FFFFFF', padding: 16, borderRadius: 20, marginBottom: 12, shadowColor: '#64748B', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 6, ...Platform.select({ android: { elevation: 1 } }) },
  commodityInfo: { flexDirection: 'row', alignItems: 'center' },
  commodityIcon: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#F3F4F6', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  commodityIconText: { fontSize: 18, fontWeight: '700', color: '#6B7280' },
  commodityName: { fontSize: 15, fontWeight: '600', color: '#111827' },
  commodityUnit: { fontSize: 12, color: '#9CA3AF' },
  commodityPriceContainer: { alignItems: 'flex-end' },
  commodityPrice: { fontSize: 15, fontWeight: '700', color: '#111827', marginBottom: 4 },
  trendBadge: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6 },
  trendText: { fontSize: 11, fontWeight: '600', marginLeft: 4 },

  // Trade Screen
  tradeActions: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 32 },
  tradeBtn: { flex: 0.48, height: 100, borderRadius: 24, alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 10, ...Platform.select({ android: { elevation: 4 } }) },
  tradeBtnText: { color: '#FFF', fontSize: 16, fontWeight: '700', marginTop: 8 },
  activeContracts: { marginBottom: 32 },
  contractCard: { backgroundColor: '#FFFFFF', borderRadius: 24, padding: 20, shadowColor: '#64748B', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 10, ...Platform.select({ android: { elevation: 2 } }), borderWidth: 1, borderColor: '#F3F4F6' },
  contractHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  contractTitle: { fontSize: 16, fontWeight: '700', color: '#111827' },
  statusBadge: { backgroundColor: '#FEF3C7', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  statusText: { fontSize: 12, fontWeight: '600', color: '#B45309' },
  contractDetail: { fontSize: 13, color: '#9CA3AF', marginBottom: 16 },
  contractRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 16 },
  contractValueLabel: { fontSize: 14, color: '#6B7280', fontWeight: '500' },
  contractValue: { fontSize: 20, fontWeight: '700', color: '#111827' },
  progressBarBg: { height: 8, backgroundColor: '#F3F4F6', borderRadius: 4, overflow: 'hidden', marginBottom: 8 },
  progressBarFill: { height: 8, backgroundColor: '#F59E0B' },
  progressText: { fontSize: 12, color: '#6B7280', fontStyle: 'italic' },
  historyItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  historyLeft: { flexDirection: 'row', alignItems: 'center' },
  historyIcon: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#DCFCE7', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  historyTitle: { fontSize: 14, fontWeight: '600', color: '#111827' },
  historyDate: { fontSize: 12, color: '#9CA3AF' },
  historyAmount: { fontSize: 14, fontWeight: '700', color: '#059669' },
  floatingTradeBtn: { position: 'absolute', bottom: 120, right: 24, width: 64, height: 64, borderRadius: 32, backgroundColor: '#111827', alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.3, shadowRadius: 16, ...Platform.select({ android: { elevation: 8 } }) },

  // Learn Screen
  courseFilterScroll: { maxHeight: 50, marginBottom: 16 },
  courseFilter: { paddingHorizontal: 20, paddingVertical: 10, borderRadius: 24, backgroundColor: '#fff', borderWidth: 1, borderColor: '#F3F4F6', marginRight: 10 },
  courseFilterActive: { backgroundColor: '#111827', borderColor: '#111827' },
  courseFilterText: { fontSize: 13, fontWeight: '600', color: '#6B7280' },
  courseFilterTextActive: { color: '#FFF' },
  coursesGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  courseCard: { width: '48%', backgroundColor: '#FFFFFF', borderRadius: 20, marginBottom: 16, overflow: 'hidden', padding: 12, shadowColor: '#64748B', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 8, ...Platform.select({ android: { elevation: 2 } }) },
  courseThumbnail: { height: 100, borderRadius: 16, marginBottom: 12, alignItems: 'center', justifyContent: 'center' },
  courseInfo: {},
  courseTag: { position: 'absolute', top: -100, right: 8, backgroundColor: 'rgba(255,255,255,0.9)', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6 }, // visuals only
  courseTagText: { fontSize: 10, fontWeight: '700', color: '#111827', textTransform: 'uppercase' },
  courseTitle: { fontSize: 14, fontWeight: '700', color: '#111827', marginBottom: 4, lineHeight: 20 },
  courseDur: { fontSize: 12, color: '#9CA3AF' },

  // Profile Screen
  profileHeader: { alignItems: 'center', marginBottom: 40 },
  avatarContainer: { width: 100, height: 100, borderRadius: 50, backgroundColor: '#F3F4F6', alignItems: 'center', justifyContent: 'center', marginBottom: 16, borderWidth: 4, borderColor: '#FFF', shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10 },
  avatarText: { fontSize: 32, fontWeight: '700', color: '#6B7280' },
  profileName: { fontSize: 24, fontWeight: '700', color: '#111827', marginBottom: 4 },
  profileRole: { fontSize: 14, color: '#6B7280', fontWeight: '500' },
  settingsList: { backgroundColor: '#FFFFFF', borderRadius: 24, padding: 8, marginBottom: 32 },
  settingItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderBottomWidth: 1, borderBottomColor: '#F9FAFB' },
  settingLeft: { flexDirection: 'row', alignItems: 'center' },
  settingIconBox: { width: 36, height: 36, borderRadius: 12, backgroundColor: '#F3F4F6', alignItems: 'center', justifyContent: 'center', marginRight: 16 },
  settingLabel: { fontSize: 15, fontWeight: '500', color: '#374151' },
  logoutBtn: { backgroundColor: '#111827', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 16, borderRadius: 20, marginTop: 20 },
  logoutText: { color: '#FFF', fontWeight: '700', fontSize: 16, marginLeft: 8 },

  // Bottom Nav Bar
  bottomNavContainer: { position: 'absolute', bottom: 30, left: 0, right: 0, alignItems: 'center', zIndex: 100 },
  bottomNavBar: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    // backgroundColor removed, gradient takes over
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 100,
    width: Dimensions.get('window').width * 0.85,
    height: 76,
    shadowColor: '#10B981', // Emerald Green Glow
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.4,
    shadowRadius: 24,
    elevation: 20,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.2)', // Subtle glass border
    ...Platform.select({
      web: {
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
      },
    }),
  },
  navItem: { width: 50, height: 50, alignItems: 'center', justifyContent: 'center', borderRadius: 25 },
  navItemActive: {
    // Optional
  },
  activeTabCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    shadowColor: '#059669', // Deep Green Active Shadow
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 10,
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.3)'
  },
  // FPO Specific Styles
  statCard: { flex: 0.48, borderRadius: 20, padding: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  statLabel: { fontSize: 13, color: '#6B7280', marginBottom: 4, fontWeight: '600' },
  statValue: { fontSize: 24, fontWeight: '700' },
  statIcon: { position: 'absolute', top: 16, right: 16, opacity: 0.5 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#111827', marginVertical: 16 },
  activityCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF', padding: 16, borderRadius: 12, marginBottom: 12, borderWidth: 1, borderColor: '#F3F4F6' },
  activityDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#059669', marginRight: 12 },
  activityText: { fontSize: 14, color: '#374151', fontWeight: '500' },
  memberCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF', padding: 12, borderRadius: 16, marginBottom: 12, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4, elevation: 1 },
  memberAvatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#F3F4F6', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  memberInitials: { fontSize: 16, fontWeight: '700', color: '#4B5563' },
  memberInfo: { flex: 1 },
  memberName: { fontSize: 15, fontWeight: '700', color: '#111827' },
  memberLocation: { fontSize: 13, color: '#6B7280' },
  callBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#ECFDF5', alignItems: 'center', justifyContent: 'center' },
  chartCard: { backgroundColor: '#FFF', padding: 16, borderRadius: 24, marginBottom: 20, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 8, elevation: 2 },
  chartTitle: { fontSize: 16, fontWeight: '700', color: '#111827' },
  aiInsight: { marginTop: 12, fontSize: 13, color: '#059669', fontStyle: 'italic', padding: 8, backgroundColor: '#ECFDF5', borderRadius: 8 },

  // --- FPO Screen Styles ---
  fpoSwitcher: {
    flexDirection: 'row',
    backgroundColor: '#F3F4F6',
    borderRadius: 16,
    padding: 4,
    marginBottom: 24,
  },
  fpoSwitchItem: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 14,
  },
  fpoSwitchItemActive: {
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  fpoSwitchText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
    fontFamily: '"SF Pro Display", "Inter", "Poppins", sans-serif',
  },
  fpoSwitchTextActive: {
    color: '#059669',
  },
  tabContent: {
    flex: 1,
  },
  fpoHeaderCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 20,
    marginBottom: 24,
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  fpoIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#ECFDF5',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  fpoName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
    flexWrap: 'wrap',
    maxWidth: 220,
    fontFamily: '"SF Pro Display", "Inter", "Poppins", sans-serif',
  },
  fpoId: {
    fontSize: 12,
    color: '#6B7280',
    fontFamily: '"SF Pro Display", "Inter", "Poppins", sans-serif',
  },
  targetCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#F3F4F6',
    shadowColor: '#000',
    shadowOpacity: 0.02,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 }
  },
  targetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  targetCrop: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  targetStatus: {
    fontSize: 13,
    fontWeight: '600',
    color: '#059669',
  },
  targetRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  targetLabel: {
    fontSize: 13,
    color: '#4B5563',
  },
  targetFooter: {
    marginTop: 12,
    fontSize: 12,
    color: '#6B7280',
    fontStyle: 'italic',
  },
  contractProposalCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 }
  },
  proposalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  proposalTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  proposalBadge: {
    backgroundColor: '#DBEAFE',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  proposalBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#1E40AF',
    textTransform: 'uppercase',
  },
  proposalDetails: {
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },
  proposalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  proposalText: {
    marginLeft: 8,
    fontSize: 13,
    color: '#4B5563',
    fontWeight: '500',
  },
  proposalActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionBtnOutline: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    alignItems: 'center',
  },
  actionBtnTextOutline: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
  },
  actionBtnPrimary: {
    flex: 1.5,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#059669',
    alignItems: 'center',
  },
  actionBtnTextPrimary: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },

  // Join FPO
  fpoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  fpoCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  fpoCardIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F0FDFA',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  fpoInitials: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F766E',
  },
  fpoCardName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 2,
  },
  fpoCardLocation: {
    fontSize: 13,
    color: '#6B7280',
  },
  fpoCardStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
    paddingHorizontal: 4,
  },
  fpoStat: {
    fontSize: 13,
    color: '#4B5563',
  },
  joinBtnText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },

  // --- Price Prediction Styles ---
  cropSelectorScroll: {
    marginBottom: 16,
  },
  cropChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  cropChipActive: {
    backgroundColor: '#059669',
    borderColor: '#059669',
  },
  cropChipText: {
    fontSize: 14,
    color: '#4B5563',
    fontWeight: '600',
    fontFamily: '"SF Pro Display", "Inter", "Poppins", sans-serif',
  },
  cropChipTextActive: {
    color: '#FFFFFF',
  },
  predictionContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  predictionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  predictionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  predictionList: {
    gap: 12,
  },
  predictionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  predictionDay: {
    fontSize: 14,
    color: '#4B5563',
    fontWeight: '500',
  },
  predictionRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  predictionPrice: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111827',
  },
  aiInsightBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#ECFDF5',
    padding: 12,
    borderRadius: 12,
    marginTop: 20,
  },
  aiInsightText: {
    flex: 1,
    fontSize: 13,
    color: '#047857',
    fontWeight: '500',
    fontStyle: 'italic',
    color: '#047857',
    fontWeight: '500',
    fontStyle: 'italic',
    lineHeight: 18,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 20,
    width: '80%',
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  languageOption: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 8,
  },
  languageOptionActive: {
    backgroundColor: '#ECFDF5',
  },
  languageText: {
    fontSize: 16,
    color: '#374151',
  },
  languageTextActive: {
    color: '#059669',
    fontWeight: '700',
  },
  closeButton: {
    marginTop: 20,
    backgroundColor: '#111827',
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  closeButtonText: {
    color: 'white',
    fontWeight: '600',
  },
});
