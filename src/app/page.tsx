'use client'

import React, { useState, useEffect } from 'react'
import { Wallet, TrendingUp, TrendingDown, Send, QrCode, CreditCard, Eye, EyeOff, Plus, ArrowUpRight, ArrowDownLeft, Coins, Image, RefreshCw, Bell, Settings, Copy, Check, User, Lock, Mail, LogIn, UserPlus, Crown, Star, Zap, ShoppingCart, Calendar, Shield, X, Globe, DollarSign, Euro, PoundSterling, Smartphone, MapPin, Languages, Phone } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

// Mock data para demonstração
const mockCryptos = [
  { symbol: 'BTC', name: 'Bitcoin', price: 43250.50, change: 2.45, balance: 0.5432, value: 23485.67, icon: '₿' },
  { symbol: 'ETH', name: 'Ethereum', price: 2650.30, change: -1.23, balance: 8.2341, value: 21834.52, icon: 'Ξ' },
  { symbol: 'BNB', name: 'Binance Coin', price: 315.80, change: 3.67, balance: 25.67, value: 8108.44, icon: 'B' },
  { symbol: 'ADA', name: 'Cardano', price: 0.485, change: 5.23, balance: 5420.33, value: 2628.86, icon: 'A' },
  { symbol: 'SOL', name: 'Solana', price: 98.45, change: -2.15, balance: 15.23, value: 1499.41, icon: 'S' },
]

const mockNFTs = [
  { name: 'Bored Ape #1234', collection: 'BAYC', price: 45.2, image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200&h=200&fit=crop' },
  { name: 'CryptoPunk #5678', collection: 'CryptoPunks', price: 78.5, image: 'https://images.unsplash.com/photo-1634973357973-f2ed2657db3c?w=200&h=200&fit=crop' },
  { name: 'Azuki #9012', collection: 'Azuki', price: 12.3, image: 'https://images.unsplash.com/photo-1635322966219-b75ed372eb01?w=200&h=200&fit=crop' },
]

const chartData = [
  { time: '00:00', value: 56420 },
  { time: '04:00', value: 57230 },
  { time: '08:00', value: 58100 },
  { time: '12:00', value: 57850 },
  { time: '16:00', value: 58920 },
  { time: '20:00', value: 59340 },
  { time: '24:00', value: 58556 },
]

const pieData = [
  { name: 'Bitcoin', value: 40, color: '#F7931A' },
  { name: 'Ethereum', value: 30, color: '#627EEA' },
  { name: 'Others', value: 30, color: '#8B5CF6' },
]

// Planos de assinatura
const subscriptionPlans = [
  {
    id: 'basic',
    name: 'Básico',
    price: 0,
    period: 'Gratuito',
    icon: User,
    color: 'from-gray-500 to-gray-600',
    features: [
      'Recursos limitados',
      'Taxas altas de transação (5%)',
      'Suporte básico',
      'Limite de R$ 1.000/mês',
      'Apenas 3 criptomoedas'
    ],
    limitations: [
      'Sem acesso a NFTs premium',
      'Sem relatórios avançados',
      'Sem proteção MEV'
    ]
  },
  {
    id: 'intermediate',
    name: 'Intermediário',
    price: 57,
    period: 'por mês',
    icon: Star,
    color: 'from-blue-500 to-purple-600',
    popular: true,
    features: [
      'Taxa reduzida (2.5%)',
      'Limite de R$ 10.000/mês',
      'Suporte prioritário',
      'Acesso a todas as criptomoedas',
      'NFTs básicos inclusos',
      'Relatórios mensais'
    ],
    limitations: [
      'Sem recursos profissionais',
      'Limite de transações simultâneas'
    ]
  },
  {
    id: 'professional',
    name: 'Profissional',
    price: 150,
    period: 'por mês',
    icon: Crown,
    color: 'from-yellow-500 to-orange-600',
    features: [
      'Taxa mínima (1.2%)',
      'Acesso total e ilimitado',
      'Suporte 24/7 dedicado',
      'Todas as funcionalidades',
      'NFTs premium inclusos',
      'Relatórios em tempo real',
      'Proteção MEV avançada',
      'API personalizada',
      'Gerente de conta dedicado'
    ],
    limitations: []
  }
]

// Moedas suportadas
const supportedCurrencies = [
  { code: 'USD', symbol: '$', name: 'Dólar Americano', icon: DollarSign },
  { code: 'EUR', symbol: '€', name: 'Euro', icon: Euro },
  { code: 'GBP', symbol: '£', name: 'Libra Esterlina', icon: PoundSterling },
  { code: 'BRL', symbol: 'R$', name: 'Real Brasileiro', icon: DollarSign },
  { code: 'JPY', symbol: '¥', name: 'Iene Japonês', icon: DollarSign },
  { code: 'AUD', symbol: 'A$', name: 'Dólar Australiano', icon: DollarSign },
  { code: 'CAD', symbol: 'C$', name: 'Dólar Canadense', icon: DollarSign },
]

// Idiomas suportados
const supportedLanguages = [
  { code: 'pt-BR', name: 'Português (Brasil)', flag: '🇧🇷' },
  { code: 'en-US', name: 'English (US)', flag: '🇺🇸' },
  { code: 'es-ES', name: 'Español', flag: '🇪🇸' },
  { code: 'fr-FR', name: 'Français', flag: '🇫🇷' },
  { code: 'de-DE', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'it-IT', name: 'Italiano', flag: '🇮🇹' },
  { code: 'ja-JP', name: '日本語', flag: '🇯🇵' },
  { code: 'zh-CN', name: '中文', flag: '🇨🇳' },
  { code: 'ko-KR', name: '한국어', flag: '🇰🇷' },
]

// Países suportados
const supportedCountries = [
  'Brasil', 'Estados Unidos', 'Reino Unido', 'Canadá', 'Austrália',
  'Alemanha', 'França', 'Espanha', 'Itália', 'Portugal',
  'Japão', 'China', 'Coreia do Sul', 'Índia', 'México',
  'Argentina', 'Chile', 'Colômbia', 'Peru', 'Uruguai'
]

export default function MRWallet() {
  const [activeTab, setActiveTab] = useState('portfolio')
  const [showBalance, setShowBalance] = useState(true)
  const [copied, setCopied] = useState(false)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [showPlansModal, setShowPlansModal] = useState(false)
  const [showCheckoutModal, setShowCheckoutModal] = useState(false)
  const [showSettingsModal, setShowSettingsModal] = useState(false)
  const [currentPlan, setCurrentPlan] = useState('basic')
  
  // Estados de autenticação
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login')
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    name: '',
    phone: '',
    country: '',
    address: ''
  })
  const [authLoading, setAuthLoading] = useState(false)
  const [authError, setAuthError] = useState('')

  // Estados de configurações globais
  const [userSettings, setUserSettings] = useState({
    currency: 'USD',
    language: 'pt-BR',
    country: 'Brasil',
    phone: '',
    address: '',
    twoFactorEnabled: false,
    emailNotifications: true,
    pushNotifications: true,
    biometricAuth: false
  })

  // Estados do checkout
  const [checkoutStep, setCheckoutStep] = useState<'select' | 'payment' | 'confirmation'>('select')
  const [selectedAsset, setSelectedAsset] = useState<any>(null)
  const [purchaseAmount, setPurchaseAmount] = useState('')
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'bank' | 'pix'>('card')
  const [paymentData, setPaymentData] = useState({
    // Dados do cartão
    cardNumber: '',
    cardName: '',
    cardExpiry: '',
    cardCvv: '',
    // Dados bancários
    bankName: '',
    accountNumber: '',
    routingNumber: '',
    accountType: 'checking',
    // Dados PIX
    pixKey: '',
    pixKeyType: 'cpf',
    pixBankAccount: '',
    pixGenerateRandom: false
  })
  const [savedPaymentMethods, setSavedPaymentMethods] = useState([
    {
      id: '1',
      type: 'card',
      name: 'Cartão Visa',
      details: '**** 4532',
      isDefault: true
    },
    {
      id: '2',
      type: 'bank',
      name: 'Banco do Brasil',
      details: 'Conta Corrente',
      isDefault: false
    }
  ])

  const totalBalance = mockCryptos.reduce((sum, crypto) => sum + crypto.value, 0)
  const totalChange = 2.34 // Mock change percentage

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText('0x742d35Cc6634C0532925a3b8D4C0532925a3b8D4')
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      // Fallback para ambientes que não suportam clipboard API
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const handleRefresh = () => {
    setIsRefreshing(true)
    setTimeout(() => setIsRefreshing(false), 1500)
  }

  const formatCurrency = (value: number) => {
    if (!mounted) return '$0.00'
    const currency = supportedCurrencies.find(c => c.code === userSettings.currency)
    return value.toLocaleString('en-US', {
      style: 'currency',
      currency: userSettings.currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })
  }

  const formatNumber = (value: number) => {
    if (!mounted) return '0'
    return value.toLocaleString('en-US')
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    setAuthError('')
  }

  const handleSettingsChange = (field: string, value: any) => {
    setUserSettings(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault()
    setAuthLoading(true)
    setAuthError('')

    // Validações básicas
    if (!formData.email || !formData.password) {
      setAuthError('Por favor, preencha todos os campos obrigatórios')
      setAuthLoading(false)
      return
    }

    if (authMode === 'register') {
      if (!formData.name) {
        setAuthError('Nome é obrigatório para criar conta')
        setAuthLoading(false)
        return
      }
      if (!formData.phone) {
        setAuthError('Telefone é obrigatório para criar conta')
        setAuthLoading(false)
        return
      }
      if (!formData.country) {
        setAuthError('País é obrigatório para criar conta')
        setAuthLoading(false)
        return
      }
      if (formData.password !== formData.confirmPassword) {
        setAuthError('As senhas não coincidem')
        setAuthLoading(false)
        return
      }
      if (formData.password.length < 6) {
        setAuthError('A senha deve ter pelo menos 6 caracteres')
        setAuthLoading(false)
        return
      }
    }

    // Simular autenticação (em produção seria uma API real)
    setTimeout(() => {
      if (authMode === 'login') {
        // Simular login
        if (formData.email === 'demo@mrwallet.com' && formData.password === '123456') {
          setIsAuthenticated(true)
          localStorage.setItem('mrwallet_user', JSON.stringify({
            email: formData.email,
            name: 'Demo User'
          }))
        } else {
          setAuthError('Email ou senha incorretos')
        }
      } else {
        // Simular registro
        setIsAuthenticated(true)
        setUserSettings(prev => ({
          ...prev,
          phone: formData.phone,
          country: formData.country,
          address: formData.address
        }))
        localStorage.setItem('mrwallet_user', JSON.stringify({
          email: formData.email,
          name: formData.name,
          phone: formData.phone,
          country: formData.country
        }))
      }
      setAuthLoading(false)
    }, 1500)
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    localStorage.removeItem('mrwallet_user')
    setFormData({
      email: '',
      password: '',
      confirmPassword: '',
      name: '',
      phone: '',
      country: '',
      address: ''
    })
  }

  const handlePlanUpgrade = (planId: string) => {
    setCurrentPlan(planId)
    setShowPlansModal(false)
    // Aqui seria integrado com sistema de pagamento real
    alert(`Plano ${subscriptionPlans.find(p => p.id === planId)?.name} ativado com sucesso!`)
  }

  const getCurrentPlanInfo = () => {
    return subscriptionPlans.find(plan => plan.id === currentPlan) || subscriptionPlans[0]
  }

  // Funções do checkout
  const handleBuyAsset = (asset: any) => {
    setSelectedAsset(asset)
    setShowCheckoutModal(true)
    setCheckoutStep('select')
  }

  const handlePaymentDataChange = (field: string, value: string) => {
    setPaymentData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const generateRandomPixKey = () => {
    const randomKey = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15)
    setPaymentData(prev => ({
      ...prev,
      pixKey: randomKey,
      pixGenerateRandom: true
    }))
  }

  const handleSavePaymentMethod = () => {
    const newMethod = {
      id: Date.now().toString(),
      type: paymentMethod,
      name: paymentMethod === 'card' ? `Cartão ${paymentData.cardName}` : 
            paymentMethod === 'bank' ? paymentData.bankName : 
            'PIX',
      details: paymentMethod === 'card' ? `**** ${paymentData.cardNumber.slice(-4)}` :
               paymentMethod === 'bank' ? 'Conta Bancária' :
               paymentData.pixKey.substring(0, 10) + '...',
      isDefault: false
    }
    setSavedPaymentMethods(prev => [...prev, newMethod])
  }

  const handlePurchaseComplete = () => {
    // Simular processamento da compra
    setTimeout(() => {
      setCheckoutStep('confirmation')
      // Salvar método de pagamento se não existir
      handleSavePaymentMethod()
    }, 2000)
  }

  const resetCheckout = () => {
    setShowCheckoutModal(false)
    setCheckoutStep('select')
    setSelectedAsset(null)
    setPurchaseAmount('')
    setPaymentData({
      cardNumber: '',
      cardName: '',
      cardExpiry: '',
      cardCvv: '',
      bankName: '',
      accountNumber: '',
      routingNumber: '',
      accountType: 'checking',
      pixKey: '',
      pixKeyType: 'cpf',
      pixBankAccount: '',
      pixGenerateRandom: false
    })
  }

  useEffect(() => {
    setMounted(true)
    
    // Verificar se usuário já está logado
    const savedUser = localStorage.getItem('mrwallet_user')
    if (savedUser) {
      setIsAuthenticated(true)
    }
    
    // Simular atualizações em tempo real
    const interval = setInterval(() => {
      // Aqui seria a integração real com APIs de mercado
    }, 30000)
    return () => clearInterval(interval)
  }, [])

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    )
  }

  // Tela de autenticação
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl flex items-center justify-center mx-auto mb-4">
              <Wallet className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">MR Wallet</h1>
            <p className="text-gray-400">Sua carteira global de criptomoedas e NFTs</p>
          </div>

          {/* Formulário de autenticação */}
          <div className="bg-black/20 backdrop-blur-lg rounded-3xl p-8 border border-white/10">
            {/* Tabs */}
            <div className="flex space-x-1 bg-white/5 rounded-2xl p-1 mb-6">
              <button
                onClick={() => {
                  setAuthMode('login')
                  setAuthError('')
                }}
                className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-xl transition-all ${
                  authMode === 'login'
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <LogIn className="w-4 h-4" />
                <span className="font-medium">Entrar</span>
              </button>
              <button
                onClick={() => {
                  setAuthMode('register')
                  setAuthError('')
                }}
                className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-xl transition-all ${
                  authMode === 'register'
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <UserPlus className="w-4 h-4" />
                <span className="font-medium">Criar Conta</span>
              </button>
            </div>

            <form onSubmit={handleAuth} className="space-y-4">
              {authMode === 'register' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Nome Completo
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        placeholder="Seu nome completo"
                        required={authMode === 'register'}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Telefone (com código do país)
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        placeholder="+55 11 99999-9999"
                        required={authMode === 'register'}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      País
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <select
                        name="country"
                        value={formData.country}
                        onChange={handleInputChange}
                        className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        required={authMode === 'register'}
                      >
                        <option value="">Selecione seu país</option>
                        {supportedCountries.map(country => (
                          <option key={country} value={country}>{country}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Endereço (Opcional)
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        placeholder="Rua, número, cidade"
                      />
                    </div>
                  </div>
                </>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="seu@email.com"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Senha
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="Sua senha"
                    required
                  />
                </div>
              </div>

              {authMode === 'register' && (
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Confirmar Senha
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="password"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="Confirme sua senha"
                      required={authMode === 'register'}
                    />
                  </div>
                </div>
              )}

              {authError && (
                <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-3">
                  <p className="text-red-400 text-sm">{authError}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={authLoading}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 px-4 rounded-xl font-semibold hover:from-purple-600 hover:to-pink-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {authLoading ? (
                  <div className="flex items-center justify-center space-x-2">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>Processando...</span>
                  </div>
                ) : (
                  authMode === 'login' ? 'Entrar na Carteira' : 'Criar Conta'
                )}
              </button>
            </form>

            {authMode === 'login' && (
              <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl">
                <p className="text-blue-400 text-sm mb-2">🎯 Conta Demo:</p>
                <p className="text-gray-300 text-xs">Email: demo@mrwallet.com</p>
                <p className="text-gray-300 text-xs">Senha: 123456</p>
              </div>
            )}

            <div className="mt-6 flex items-center justify-center space-x-2 text-sm text-gray-400">
              <Globe className="w-4 h-4" />
              <span>Disponível em 20+ países</span>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="bg-black/20 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                <Wallet className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">MR Wallet</h1>
                <p className="text-xs text-gray-400">Global Crypto Wallet</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              {/* Indicador de moeda */}
              <div className="flex items-center space-x-2 bg-white/5 px-3 py-1.5 rounded-lg">
                {React.createElement(supportedCurrencies.find(c => c.code === userSettings.currency)?.icon || DollarSign, { className: "w-4 h-4 text-gray-300" })}
                <span className="text-sm text-gray-300">{userSettings.currency}</span>
              </div>
              {/* Indicador do plano atual */}
              <div className="flex items-center space-x-2">
                <div className={`w-6 h-6 bg-gradient-to-r ${getCurrentPlanInfo().color} rounded-lg flex items-center justify-center`}>
                  {React.createElement(getCurrentPlanInfo().icon, { className: "w-4 h-4 text-white" })}
                </div>
                <span className="text-sm text-gray-300">{getCurrentPlanInfo().name}</span>
              </div>
              <button 
                onClick={handleRefresh}
                className={`p-2 text-gray-400 hover:text-white transition-colors ${isRefreshing ? 'animate-spin' : ''}`}
              >
                <RefreshCw className="w-5 h-5" />
              </button>
              <button className="p-2 text-gray-400 hover:text-white transition-colors">
                <Bell className="w-5 h-5" />
              </button>
              <button 
                onClick={() => setShowSettingsModal(true)}
                className="p-2 text-gray-400 hover:text-white transition-colors"
              >
                <Settings className="w-5 h-5" />
              </button>
              <button 
                onClick={handleLogout}
                className="p-2 text-gray-400 hover:text-red-400 transition-colors"
                title="Sair"
              >
                <User className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Balance Card */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl p-8 mb-8 text-white">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-purple-100 text-sm mb-2">Total Portfolio Value</p>
              <div className="flex items-center space-x-3">
                {showBalance ? (
                  <h2 className="text-4xl font-bold">{formatCurrency(totalBalance)}</h2>
                ) : (
                  <h2 className="text-4xl font-bold">••••••••</h2>
                )}
                <button 
                  onClick={() => setShowBalance(!showBalance)}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                  {showBalance ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              <div className="flex items-center space-x-2 mt-2">
                {totalChange >= 0 ? (
                  <TrendingUp className="w-4 h-4 text-green-300" />
                ) : (
                  <TrendingDown className="w-4 h-4 text-red-300" />
                )}
                <span className={`text-sm ${totalChange >= 0 ? 'text-green-300' : 'text-red-300'}`}>
                  {totalChange >= 0 ? '+' : ''}{totalChange}% (24h)
                </span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-purple-100 text-sm mb-2">Wallet Address</p>
              <div className="flex items-center space-x-2">
                <code className="text-sm bg-white/10 px-3 py-1 rounded-lg">
                  0x742d...8D4
                </code>
                <button 
                  onClick={handleCopyAddress}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
            <button className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 hover:bg-white/20 transition-colors">
              <Send className="w-6 h-6 mb-2 mx-auto" />
              <span className="text-sm font-medium">Send</span>
            </button>
            <button className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 hover:bg-white/20 transition-colors">
              <QrCode className="w-6 h-6 mb-2 mx-auto" />
              <span className="text-sm font-medium">Receive</span>
            </button>
            <button 
              onClick={() => setShowCheckoutModal(true)}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 hover:bg-white/20 transition-colors"
            >
              <ShoppingCart className="w-6 h-6 mb-2 mx-auto" />
              <span className="text-sm font-medium">Buy</span>
            </button>
            <button className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 hover:bg-white/20 transition-colors">
              <Plus className="w-6 h-6 mb-2 mx-auto" />
              <span className="text-sm font-medium">Add Token</span>
            </button>
            <button 
              onClick={() => setShowPlansModal(true)}
              className="bg-gradient-to-r from-yellow-500 to-orange-500 backdrop-blur-sm rounded-2xl p-4 hover:from-yellow-600 hover:to-orange-600 transition-colors"
            >
              <Zap className="w-6 h-6 mb-2 mx-auto" />
              <span className="text-sm font-medium">Upgrade</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-1 bg-black/20 backdrop-blur-lg rounded-2xl p-1 mb-8">
          {[
            { id: 'portfolio', label: 'Portfolio', icon: Wallet },
            { id: 'market', label: 'Market', icon: TrendingUp },
            { id: 'nfts', label: 'NFTs', icon: Image },
            { id: 'transactions', label: 'History', icon: ArrowUpRight },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-xl transition-all ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span className="font-medium">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {activeTab === 'portfolio' && (
              <div className="space-y-6">
                <div className="bg-black/20 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
                  <h3 className="text-xl font-bold text-white mb-6">Your Assets</h3>
                  <div className="space-y-4">
                    {mockCryptos.map((crypto) => (
                      <div key={crypto.symbol} className="flex items-center justify-between p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold">
                            {crypto.icon}
                          </div>
                          <div>
                            <h4 className="font-semibold text-white">{crypto.name}</h4>
                            <p className="text-gray-400 text-sm">{crypto.symbol}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-4">
                          <div className="text-right">
                            <p className="font-semibold text-white">{formatCurrency(crypto.value)}</p>
                            <div className="flex items-center space-x-1">
                              <span className="text-gray-400 text-sm">{crypto.balance}</span>
                              <span className={`text-sm ${crypto.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                                {crypto.change >= 0 ? '+' : ''}{crypto.change}%
                              </span>
                            </div>
                          </div>
                          <button
                            onClick={() => handleBuyAsset(crypto)}
                            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all text-sm font-medium"
                          >
                            Buy More
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'market' && (
              <div className="bg-black/20 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
                <h3 className="text-xl font-bold text-white mb-6">Market Overview</h3>
                <div className="h-80 mb-6">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="time" stroke="#9CA3AF" />
                      <YAxis stroke="#9CA3AF" />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#1F2937', 
                          border: '1px solid #374151',
                          borderRadius: '12px'
                        }} 
                      />
                      <Line 
                        type="monotone" 
                        dataKey="value" 
                        stroke="url(#gradient)" 
                        strokeWidth={3}
                        dot={false}
                      />
                      <defs>
                        <linearGradient id="gradient" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor="#8B5CF6" />
                          <stop offset="100%" stopColor="#EC4899" />
                        </linearGradient>
                      </defs>
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-white/5 rounded-xl p-4">
                    <p className="text-gray-400 text-sm">Market Cap</p>
                    <p className="text-white font-bold text-lg">$2.1T</p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-4">
                    <p className="text-gray-400 text-sm">24h Volume</p>
                    <p className="text-white font-bold text-lg">$89.2B</p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-4">
                    <p className="text-gray-400 text-sm">BTC Dominance</p>
                    <p className="text-white font-bold text-lg">42.3%</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'nfts' && (
              <div className="bg-black/20 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
                <h3 className="text-xl font-bold text-white mb-6">Your NFTs</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {mockNFTs.map((nft, index) => (
                    <div key={index} className="bg-white/5 rounded-xl overflow-hidden hover:bg-white/10 transition-colors">
                      <img 
                        src={nft.image} 
                        alt={nft.name}
                        className="w-full h-48 object-cover"
                      />
                      <div className="p-4">
                        <h4 className="font-semibold text-white mb-1">{nft.name}</h4>
                        <p className="text-gray-400 text-sm mb-2">{nft.collection}</p>
                        <div className="flex items-center justify-between">
                          <p className="text-purple-400 font-bold">{nft.price} ETH</p>
                          <button
                            onClick={() => handleBuyAsset({...nft, symbol: 'NFT', name: nft.name})}
                            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-1 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all text-xs font-medium"
                          >
                            Buy
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'transactions' && (
              <div className="bg-black/20 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
                <h3 className="text-xl font-bold text-white mb-6">Recent Transactions</h3>
                <div className="space-y-4">
                  {[
                    { type: 'send', asset: 'BTC', amount: '0.0234', value: '$1,012.45', time: '2 hours ago', status: 'completed' },
                    { type: 'receive', asset: 'ETH', amount: '2.5', value: '$6,625.75', time: '5 hours ago', status: 'completed' },
                    { type: 'buy', asset: 'ADA', amount: '1,000', value: '$485.00', time: '1 day ago', status: 'completed' },
                    { type: 'send', asset: 'SOL', amount: '5.2', value: '$512.34', time: '2 days ago', status: 'pending' },
                  ].map((tx, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                      <div className="flex items-center space-x-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          tx.type === 'send' ? 'bg-red-500/20 text-red-400' :
                          tx.type === 'receive' ? 'bg-green-500/20 text-green-400' :
                          'bg-blue-500/20 text-blue-400'
                        }`}>
                          {tx.type === 'send' ? <ArrowUpRight className="w-5 h-5" /> :
                           tx.type === 'receive' ? <ArrowDownLeft className="w-5 h-5" /> :
                           <CreditCard className="w-5 h-5" />}
                        </div>
                        <div>
                          <p className="font-semibold text-white capitalize">{tx.type} {tx.asset}</p>
                          <p className="text-gray-400 text-sm">{tx.time}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-white">{tx.amount} {tx.asset}</p>
                        <p className="text-gray-400 text-sm">{tx.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Current Plan Info */}
            <div className="bg-black/20 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-white">Plano Atual</h3>
                <div className={`w-8 h-8 bg-gradient-to-r ${getCurrentPlanInfo().color} rounded-lg flex items-center justify-center`}>
                  {React.createElement(getCurrentPlanInfo().icon, { className: "w-5 h-5 text-white" })}
                </div>
              </div>
              <div className="mb-4">
                <h4 className="text-xl font-bold text-white">{getCurrentPlanInfo().name}</h4>
                <p className="text-gray-400">
                  {getCurrentPlanInfo().price === 0 ? 'Gratuito' : `R$ ${getCurrentPlanInfo().price}/mês`}
                </p>
              </div>
              <div className="space-y-2 mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Taxa de transação:</span>
                  <span className="text-white font-medium">
                    {currentPlan === 'basic' ? '5%' : currentPlan === 'intermediate' ? '2.5%' : '1.2%'}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Limite mensal:</span>
                  <span className="text-white font-medium">
                    {currentPlan === 'basic' ? 'R$ 1.000' : currentPlan === 'intermediate' ? 'R$ 10.000' : 'Ilimitado'}
                  </span>
                </div>
              </div>
              <button 
                onClick={() => setShowPlansModal(true)}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-2 px-4 rounded-xl font-medium hover:from-purple-600 hover:to-pink-600 transition-all"
              >
                {currentPlan === 'professional' ? 'Gerenciar Plano' : 'Fazer Upgrade'}
              </button>
            </div>

            {/* Portfolio Distribution */}
            <div className="bg-black/20 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
              <h3 className="text-lg font-bold text-white mb-4">Portfolio Distribution</h3>
              <div className="h-48 mb-4">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={80}
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2">
                {pieData.map((item, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-gray-300 text-sm">{item.name}</span>
                    </div>
                    <span className="text-white font-medium">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-black/20 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
              <h3 className="text-lg font-bold text-white mb-4">Quick Stats</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Total Assets</span>
                  <span className="text-white font-semibold">5</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">NFTs Owned</span>
                  <span className="text-white font-semibold">3</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Best Performer</span>
                  <span className="text-green-400 font-semibold">ADA +5.23%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Last Transaction</span>
                  <span className="text-white font-semibold">2h ago</span>
                </div>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="bg-black/20 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
              <h3 className="text-lg font-bold text-white mb-4">Payment Methods</h3>
              <div className="space-y-3">
                {savedPaymentMethods.map((method) => (
                  <div key={method.id} className="flex items-center space-x-3 p-3 bg-white/5 rounded-xl">
                    {method.type === 'card' ? (
                      <CreditCard className="w-5 h-5 text-blue-400" />
                    ) : method.type === 'bank' ? (
                      <Coins className="w-5 h-5 text-green-400" />
                    ) : (
                      <QrCode className="w-5 h-5 text-purple-400" />
                    )}
                    <div className="flex-1">
                      <p className="text-white font-medium">{method.name}</p>
                      <p className="text-gray-400 text-xs">{method.details}</p>
                    </div>
                    {method.isDefault && (
                      <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded">
                        Padrão
                      </span>
                    )}
                  </div>
                ))}
                <button 
                  onClick={() => setShowCheckoutModal(true)}
                  className="w-full p-3 border-2 border-dashed border-gray-600 rounded-xl text-gray-400 hover:border-purple-500 hover:text-purple-400 transition-colors"
                >
                  + Add Payment Method
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal de Configurações */}
      {showSettingsModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-black/80 backdrop-blur-lg rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-white/10">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">Configurações Globais</h2>
                <p className="text-gray-400">Configure sua experiência na MR Wallet</p>
              </div>
              <button 
                onClick={() => setShowSettingsModal(false)}
                className="p-2 text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-6">
              {/* Moeda */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-3">
                  Moeda Preferida
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {supportedCurrencies.map((currency) => (
                    <button
                      key={currency.code}
                      onClick={() => handleSettingsChange('currency', currency.code)}
                      className={`p-4 rounded-xl border transition-all ${
                        userSettings.currency === currency.code
                          ? 'border-purple-500 bg-purple-500/10'
                          : 'border-white/10 bg-white/5 hover:bg-white/10'
                      }`}
                    >
                      <div className="flex items-center space-x-2 mb-1">
                        {React.createElement(currency.icon, { className: "w-5 h-5 text-white" })}
                        <span className="font-semibold text-white">{currency.code}</span>
                      </div>
                      <p className="text-xs text-gray-400">{currency.name}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Idioma */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-3">
                  Idioma
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {supportedLanguages.map((language) => (
                    <button
                      key={language.code}
                      onClick={() => handleSettingsChange('language', language.code)}
                      className={`p-4 rounded-xl border transition-all ${
                        userSettings.language === language.code
                          ? 'border-purple-500 bg-purple-500/10'
                          : 'border-white/10 bg-white/5 hover:bg-white/10'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl">{language.flag}</span>
                        <span className="font-medium text-white">{language.name}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Informações de Contato */}
              <div>
                <h3 className="text-lg font-bold text-white mb-4">Informações de Contato</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Telefone
                    </label>
                    <input
                      type="tel"
                      value={userSettings.phone}
                      onChange={(e) => handleSettingsChange('phone', e.target.value)}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="+55 11 99999-9999"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      País
                    </label>
                    <select
                      value={userSettings.country}
                      onChange={(e) => handleSettingsChange('country', e.target.value)}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    >
                      {supportedCountries.map(country => (
                        <option key={country} value={country}>{country}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Endereço
                    </label>
                    <input
                      type="text"
                      value={userSettings.address}
                      onChange={(e) => handleSettingsChange('address', e.target.value)}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="Rua, número, cidade"
                    />
                  </div>
                </div>
              </div>

              {/* Segurança */}
              <div>
                <h3 className="text-lg font-bold text-white mb-4">Segurança</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                    <div className="flex items-center space-x-3">
                      <Shield className="w-5 h-5 text-green-400" />
                      <div>
                        <p className="text-white font-medium">Autenticação de Dois Fatores</p>
                        <p className="text-gray-400 text-xs">Adicione uma camada extra de segurança</p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleSettingsChange('twoFactorEnabled', !userSettings.twoFactorEnabled)}
                      className={`relative w-12 h-6 rounded-full transition-colors ${
                        userSettings.twoFactorEnabled ? 'bg-green-500' : 'bg-gray-600'
                      }`}
                    >
                      <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                        userSettings.twoFactorEnabled ? 'translate-x-6' : ''
                      }`} />
                    </button>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                    <div className="flex items-center space-x-3">
                      <Smartphone className="w-5 h-5 text-blue-400" />
                      <div>
                        <p className="text-white font-medium">Autenticação Biométrica</p>
                        <p className="text-gray-400 text-xs">Use impressão digital ou Face ID</p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleSettingsChange('biometricAuth', !userSettings.biometricAuth)}
                      className={`relative w-12 h-6 rounded-full transition-colors ${
                        userSettings.biometricAuth ? 'bg-green-500' : 'bg-gray-600'
                      }`}
                    >
                      <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                        userSettings.biometricAuth ? 'translate-x-6' : ''
                      }`} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Notificações */}
              <div>
                <h3 className="text-lg font-bold text-white mb-4">Notificações</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                    <div className="flex items-center space-x-3">
                      <Mail className="w-5 h-5 text-purple-400" />
                      <div>
                        <p className="text-white font-medium">Notificações por Email</p>
                        <p className="text-gray-400 text-xs">Receba atualizações por email</p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleSettingsChange('emailNotifications', !userSettings.emailNotifications)}
                      className={`relative w-12 h-6 rounded-full transition-colors ${
                        userSettings.emailNotifications ? 'bg-green-500' : 'bg-gray-600'
                      }`}
                    >
                      <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                        userSettings.emailNotifications ? 'translate-x-6' : ''
                      }`} />
                    </button>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                    <div className="flex items-center space-x-3">
                      <Bell className="w-5 h-5 text-yellow-400" />
                      <div>
                        <p className="text-white font-medium">Notificações Push</p>
                        <p className="text-gray-400 text-xs">Receba alertas no dispositivo</p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleSettingsChange('pushNotifications', !userSettings.pushNotifications)}
                      className={`relative w-12 h-6 rounded-full transition-colors ${
                        userSettings.pushNotifications ? 'bg-green-500' : 'bg-gray-600'
                      }`}
                    >
                      <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                        userSettings.pushNotifications ? 'translate-x-6' : ''
                      }`} />
                    </button>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setShowSettingsModal(false)}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-4 px-6 rounded-xl font-semibold hover:from-purple-600 hover:to-pink-600 transition-all"
              >
                Salvar Configurações
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Checkout */}
      {showCheckoutModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-black/80 backdrop-blur-lg rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-white/10">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">
                  {checkoutStep === 'select' ? 'Comprar Criptomoedas & NFTs' :
                   checkoutStep === 'payment' ? 'Método de Pagamento' :
                   'Compra Confirmada'}
                </h2>
                <p className="text-gray-400">
                  {checkoutStep === 'select' ? 'Escolha o que deseja comprar' :
                   checkoutStep === 'payment' ? 'Configure seu método de pagamento' :
                   'Sua compra foi processada com sucesso'}
                </p>
              </div>
              <button 
                onClick={resetCheckout}
                className="p-2 text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {checkoutStep === 'select' && (
              <div className="space-y-6">
                {/* Seleção de Asset */}
                <div>
                  <h3 className="text-xl font-bold text-white mb-4">Escolha o Ativo</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Criptomoedas */}
                    <div className="space-y-3">
                      <h4 className="text-lg font-semibold text-white">Criptomoedas</h4>
                      {mockCryptos.slice(0, 3).map((crypto) => (
                        <button
                          key={crypto.symbol}
                          onClick={() => setSelectedAsset(crypto)}
                          className={`w-full p-4 rounded-xl border transition-all ${
                            selectedAsset?.symbol === crypto.symbol
                              ? 'border-purple-500 bg-purple-500/10'
                              : 'border-white/10 bg-white/5 hover:bg-white/10'
                          }`}
                        >
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold">
                              {crypto.icon}
                            </div>
                            <div className="text-left">
                              <p className="font-semibold text-white">{crypto.name}</p>
                              <p className="text-gray-400 text-sm">{formatCurrency(crypto.price)}</p>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>

                    {/* NFTs */}
                    <div className="space-y-3">
                      <h4 className="text-lg font-semibold text-white">NFTs</h4>
                      {mockNFTs.map((nft, index) => (
                        <button
                          key={index}
                          onClick={() => setSelectedAsset({...nft, symbol: 'NFT', price: nft.price})}
                          className={`w-full p-4 rounded-xl border transition-all ${
                            selectedAsset?.name === nft.name
                              ? 'border-purple-500 bg-purple-500/10'
                              : 'border-white/10 bg-white/5 hover:bg-white/10'
                          }`}
                        >
                          <div className="flex items-center space-x-3">
                            <img 
                              src={nft.image} 
                              alt={nft.name}
                              className="w-10 h-10 rounded-lg object-cover"
                            />
                            <div className="text-left">
                              <p className="font-semibold text-white">{nft.name}</p>
                              <p className="text-gray-400 text-sm">{nft.price} ETH</p>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Quantidade */}
                {selectedAsset && (
                  <div>
                    <h3 className="text-xl font-bold text-white mb-4">Quantidade</h3>
                    <div className="bg-white/5 rounded-xl p-4">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-gray-400">Comprando:</span>
                        <span className="text-white font-semibold">{selectedAsset.name}</span>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            {selectedAsset.symbol === 'NFT' ? 'Quantidade (unidades)' : `Quantidade (${selectedAsset.symbol})`}
                          </label>
                          <input
                            type="number"
                            value={purchaseAmount}
                            onChange={(e) => setPurchaseAmount(e.target.value)}
                            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            placeholder={selectedAsset.symbol === 'NFT' ? '1' : '0.001'}
                            step={selectedAsset.symbol === 'NFT' ? '1' : '0.001'}
                            min="0"
                          />
                        </div>
                        {purchaseAmount && (
                          <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                            <span className="text-gray-400">Total estimado:</span>
                            <span className="text-white font-bold text-lg">
                              {selectedAsset.symbol === 'NFT' 
                                ? `${(parseFloat(purchaseAmount) * selectedAsset.price).toFixed(4)} ETH`
                                : formatCurrency(parseFloat(purchaseAmount) * selectedAsset.price)
                              }
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                <button
                  onClick={() => setCheckoutStep('payment')}
                  disabled={!selectedAsset || !purchaseAmount}
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-4 px-6 rounded-xl font-semibold hover:from-purple-600 hover:to-pink-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continuar para Pagamento
                </button>
              </div>
            )}

            {checkoutStep === 'payment' && (
              <div className="space-y-6">
                {/* Resumo da compra */}
                <div className="bg-white/5 rounded-xl p-4">
                  <h3 className="text-lg font-bold text-white mb-3">Resumo da Compra</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Ativo:</span>
                      <span className="text-white">{selectedAsset?.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Quantidade:</span>
                      <span className="text-white">{purchaseAmount} {selectedAsset?.symbol}</span>
                    </div>
                    <div className="flex justify-between font-bold">
                      <span className="text-gray-400">Total:</span>
                      <span className="text-white">
                        {selectedAsset?.symbol === 'NFT' 
                          ? `${(parseFloat(purchaseAmount) * selectedAsset.price).toFixed(4)} ETH`
                          : formatCurrency(parseFloat(purchaseAmount) * selectedAsset.price)
                        }
                      </span>
                    </div>
                  </div>
                </div>

                {/* Método de pagamento */}
                <div>
                  <h3 className="text-xl font-bold text-white mb-4">Método de Pagamento</h3>
                  <div className="flex space-x-1 bg-white/5 rounded-2xl p-1 mb-6">
                    <button
                      onClick={() => setPaymentMethod('card')}
                      className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-xl transition-all ${
                        paymentMethod === 'card'
                          ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                          : 'text-gray-400 hover:text-white'
                      }`}
                    >
                      <CreditCard className="w-4 h-4" />
                      <span className="font-medium">Cartão</span>
                    </button>
                    <button
                      onClick={() => setPaymentMethod('bank')}
                      className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-xl transition-all ${
                        paymentMethod === 'bank'
                          ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                          : 'text-gray-400 hover:text-white'
                      }`}
                    >
                      <Coins className="w-4 h-4" />
                      <span className="font-medium">Conta Bancária</span>
                    </button>
                    <button
                      onClick={() => setPaymentMethod('pix')}
                      className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-xl transition-all ${
                        paymentMethod === 'pix'
                          ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                          : 'text-gray-400 hover:text-white'
                      }`}
                    >
                      <QrCode className="w-4 h-4" />
                      <span className="font-medium">PIX</span>
                    </button>
                  </div>

                  {/* Formulário de cartão */}
                  {paymentMethod === 'card' && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            Número do Cartão
                          </label>
                          <input
                            type="text"
                            value={paymentData.cardNumber}
                            onChange={(e) => handlePaymentDataChange('cardNumber', e.target.value)}
                            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            placeholder="1234 5678 9012 3456"
                            maxLength={19}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            Nome no Cartão
                          </label>
                          <input
                            type="text"
                            value={paymentData.cardName}
                            onChange={(e) => handlePaymentDataChange('cardName', e.target.value)}
                            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            placeholder="João Silva"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            Validade
                          </label>
                          <input
                            type="text"
                            value={paymentData.cardExpiry}
                            onChange={(e) => handlePaymentDataChange('cardExpiry', e.target.value)}
                            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            placeholder="MM/AA"
                            maxLength={5}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            CVV
                          </label>
                          <input
                            type="text"
                            value={paymentData.cardCvv}
                            onChange={(e) => handlePaymentDataChange('cardCvv', e.target.value)}
                            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            placeholder="123"
                            maxLength={4}
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Formulário de conta bancária */}
                  {paymentMethod === 'bank' && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            Nome do Banco
                          </label>
                          <input
                            type="text"
                            value={paymentData.bankName}
                            onChange={(e) => handlePaymentDataChange('bankName', e.target.value)}
                            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            placeholder="Banco do Brasil"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            Tipo de Conta
                          </label>
                          <select
                            value={paymentData.accountType}
                            onChange={(e) => handlePaymentDataChange('accountType', e.target.value)}
                            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          >
                            <option value="checking">Conta Corrente</option>
                            <option value="savings">Poupança</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            Número da Conta
                          </label>
                          <input
                            type="text"
                            value={paymentData.accountNumber}
                            onChange={(e) => handlePaymentDataChange('accountNumber', e.target.value)}
                            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            placeholder="12345-6"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            Agência
                          </label>
                          <input
                            type="text"
                            value={paymentData.routingNumber}
                            onChange={(e) => handlePaymentDataChange('routingNumber', e.target.value)}
                            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            placeholder="1234"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Formulário PIX */}
                  {paymentMethod === 'pix' && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Tipo de Chave PIX
                        </label>
                        <select
                          value={paymentData.pixKeyType}
                          onChange={(e) => handlePaymentDataChange('pixKeyType', e.target.value)}
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        >
                          <option value="cpf">CPF</option>
                          <option value="email">E-mail</option>
                          <option value="phone">Celular</option>
                          <option value="random">Chave Aleatória</option>
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Chave PIX
                        </label>
                        <div className="flex space-x-2">
                          <input
                            type="text"
                            value={paymentData.pixKey}
                            onChange={(e) => handlePaymentDataChange('pixKey', e.target.value)}
                            className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            placeholder={
                              paymentData.pixKeyType === 'cpf' ? '123.456.789-00' :
                              paymentData.pixKeyType === 'email' ? 'seu@email.com' :
                              paymentData.pixKeyType === 'phone' ? '(11) 99999-9999' :
                              'Chave aleatória'
                            }
                            disabled={paymentData.pixKeyType === 'random' && paymentData.pixGenerateRandom}
                          />
                          {paymentData.pixKeyType === 'random' && (
                            <button
                              type="button"
                              onClick={generateRandomPixKey}
                              className="px-4 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all"
                            >
                              Gerar
                            </button>
                          )}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Conta Bancária Vinculada
                        </label>
                        <input
                          type="text"
                          value={paymentData.pixBankAccount}
                          onChange={(e) => handlePaymentDataChange('pixBankAccount', e.target.value)}
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          placeholder="Banco do Brasil - Conta 12345-6"
                        />
                      </div>

                      <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4">
                        <div className="flex items-start space-x-3">
                          <Shield className="w-5 h-5 text-blue-400 mt-0.5" />
                          <div>
                            <p className="text-blue-400 font-medium text-sm">Segurança PIX</p>
                            <p className="text-gray-300 text-xs mt-1">
                              Sua chave PIX será vinculada à conta bancária informada. 
                              Certifique-se de que os dados estão corretos para evitar problemas na transação.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex space-x-4">
                  <button
                    onClick={() => setCheckoutStep('select')}
                    className="flex-1 bg-white/10 text-white py-4 px-6 rounded-xl font-semibold hover:bg-white/20 transition-all"
                  >
                    Voltar
                  </button>
                  <button
                    onClick={handlePurchaseComplete}
                    className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-4 px-6 rounded-xl font-semibold hover:from-purple-600 hover:to-pink-600 transition-all"
                  >
                    Finalizar Compra
                  </button>
                </div>
              </div>
            )}

            {checkoutStep === 'confirmation' && (
              <div className="text-center space-y-6">
                <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto">
                  <Check className="w-10 h-10 text-green-400" />
                </div>
                
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">Compra Realizada!</h3>
                  <p className="text-gray-400">
                    Sua compra foi processada com sucesso. Os ativos serão creditados em sua carteira em alguns minutos.
                  </p>
                </div>

                <div className="bg-white/5 rounded-xl p-6">
                  <h4 className="text-lg font-bold text-white mb-4">Detalhes da Transação</h4>
                  <div className="space-y-3 text-left">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Ativo:</span>
                      <span className="text-white">{selectedAsset?.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Quantidade:</span>
                      <span className="text-white">{purchaseAmount} {selectedAsset?.symbol}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Método:</span>
                      <span className="text-white">
                        {paymentMethod === 'card' ? 'Cartão de Crédito' :
                         paymentMethod === 'bank' ? 'Conta Bancária' : 'PIX'}
                      </span>
                    </div>
                    <div className="flex justify-between font-bold border-t border-white/10 pt-3">
                      <span className="text-gray-400">Total Pago:</span>
                      <span className="text-white">
                        {selectedAsset?.symbol === 'NFT' 
                          ? `${(parseFloat(purchaseAmount) * selectedAsset.price).toFixed(4)} ETH`
                          : formatCurrency(parseFloat(purchaseAmount) * selectedAsset.price)
                        }
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-4">
                  <button
                    onClick={resetCheckout}
                    className="flex-1 bg-white/10 text-white py-4 px-6 rounded-xl font-semibold hover:bg-white/20 transition-all"
                  >
                    Nova Compra
                  </button>
                  <button
                    onClick={resetCheckout}
                    className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-4 px-6 rounded-xl font-semibold hover:from-purple-600 hover:to-pink-600 transition-all"
                  >
                    Voltar à Carteira
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Modal de Planos */}
      {showPlansModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-black/80 backdrop-blur-lg rounded-3xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-white/10">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">Escolha seu Plano</h2>
                <p className="text-gray-400">Desbloqueie todo o potencial da MR Wallet</p>
              </div>
              <button 
                onClick={() => setShowPlansModal(false)}
                className="p-2 text-gray-400 hover:text-white transition-colors"
              >
                <Plus className="w-6 h-6 rotate-45" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {subscriptionPlans.map((plan) => (
                <div 
                  key={plan.id}
                  className={`relative bg-white/5 rounded-2xl p-6 border transition-all hover:bg-white/10 ${
                    plan.popular ? 'border-purple-500 ring-2 ring-purple-500/20' : 'border-white/10'
                  } ${currentPlan === plan.id ? 'ring-2 ring-green-500/50' : ''}`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                        MAIS POPULAR
                      </span>
                    </div>
                  )}
                  
                  {currentPlan === plan.id && (
                    <div className="absolute -top-3 right-4">
                      <span className="bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                        ATIVO
                      </span>
                    </div>
                  )}

                  <div className="text-center mb-6">
                    <div className={`w-16 h-16 bg-gradient-to-r ${plan.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                      {React.createElement(plan.icon, { className: "w-8 h-8 text-white" })}
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                    <div className="mb-2">
                      {plan.price === 0 ? (
                        <span className="text-3xl font-bold text-white">Gratuito</span>
                      ) : (
                        <div>
                          <span className="text-3xl font-bold text-white">R$ {plan.price}</span>
                          <span className="text-gray-400 text-sm ml-1">{plan.period}</span>
                        </div>
                      )}
                    </div>
                    <p className="text-gray-400 text-sm">Cobrança mensal automática</p>
                  </div>

                  <div className="space-y-3 mb-6">
                    {plan.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <Check className="w-5 h-5 text-green-400 flex-shrink-0" />
                        <span className="text-gray-300 text-sm">{feature}</span>
                      </div>
                    ))}
                    {plan.limitations.map((limitation, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <Plus className="w-5 h-5 text-red-400 flex-shrink-0 rotate-45" />
                        <span className="text-gray-400 text-sm">{limitation}</span>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => handlePlanUpgrade(plan.id)}
                    disabled={currentPlan === plan.id}
                    className={`w-full py-3 px-4 rounded-xl font-semibold transition-all ${
                      currentPlan === plan.id
                        ? 'bg-green-500/20 text-green-400 cursor-not-allowed'
                        : plan.popular
                        ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600'
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    {currentPlan === plan.id ? 'Plano Atual' : plan.price === 0 ? 'Usar Gratuito' : 'Assinar Agora'}
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-8 p-6 bg-white/5 rounded-2xl border border-white/10">
              <h4 className="text-lg font-bold text-white mb-3">💳 Métodos de Pagamento Aceitos</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-300">
                <div className="flex items-center space-x-2">
                  <CreditCard className="w-4 h-4" />
                  <span>Cartão de Crédito</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Coins className="w-4 h-4" />
                  <span>PIX</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CreditCard className="w-4 h-4" />
                  <span>Débito</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Coins className="w-4 h-4" />
                  <span>Transferência</span>
                </div>
              </div>
              <p className="text-xs text-gray-400 mt-3">
                🔒 Pagamentos seguros processados com criptografia de ponta. Cancele a qualquer momento.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
