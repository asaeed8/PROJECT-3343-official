import React, { useState, useEffect } from 'react';
import { Camera, Users, ShoppingCart, Package, Search, Edit2, Trash2, Phone, Mail, Calendar, UserCircle, Cake, Upload, X, BarChart3, Settings, Download, Eye, EyeOff } from 'lucide-react';

const EmilyBakesSystem = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [customers, setCustomers] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [editingItem, setEditingItem] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showImageUpload, setShowImageUpload] = useState(false);
  const [uploadedImage, setUploadedImage] = useState(null);
  const [reportType, setReportType] = useState('monthly');
  const [selectedMonth, setSelectedMonth] = useState('2025-10');
  const [selectedYear, setSelectedYear] = useState('2025');
  const [selectedDate, setSelectedDate] = useState('2025-10-26');
  const [users, setUsers] = useState([]);
  const [showPassword, setShowPassword] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [sortOrder, setSortOrder] = useState('newest');
  const [dateFilter, setDateFilter] = useState('all');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [showStartCalendar, setShowStartCalendar] = useState(false);
  const [showEndCalendar, setShowEndCalendar] = useState(false);
  const [calendarMonth, setCalendarMonth] = useState(new Date().getMonth());
  const [calendarYear, setCalendarYear] = useState(new Date().getFullYear());
  const [activeCalendar, setActiveCalendar] = useState('start');
  const [customerType, setCustomerType] = useState('new');
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [selectedStandardCake, setSelectedStandardCake] = useState('');
  const [cakeLayers, setCakeLayers] = useState([{ id: 1, flavor: '', size: '', icingColor: '', icingFlavor: '', filling: '' }]);
  const [selectedCustomerForView, setSelectedCustomerForView] = useState(null);

  useEffect(() => {
    setEmployees([
      { id: 1, name: 'Emily Boudreaux', role: 'Owner/Chief Decorator', phone: '713-555-0001', email: 'emily@emilybakes.com', hireDate: '2003-01-15' },
      { id: 2, name: 'James Mitchell', role: 'Bakery Manager', phone: '713-555-0002', email: 'james@emilybakes.com', hireDate: '2010-03-20' },
      { id: 3, name: 'Sarah Decorator', role: 'Decorator', phone: '713-555-0003', email: 'sarah@emilybakes.com', hireDate: '2015-06-10' },
      { id: 4, name: 'Mike Decorator', role: 'Decorator', phone: '713-555-0004', email: 'mike@emilybakes.com', hireDate: '2018-03-15' },
      { id: 5, name: 'Jessica Thompson', role: 'Baker', phone: '713-555-0005', email: 'jessica@emilybakes.com', hireDate: '2019-07-22' },
      { id: 6, name: 'Robert Garcia', role: 'Sales Staff', phone: '713-555-0006', email: 'robert@emilybakes.com', hireDate: '2020-02-14' },
      { id: 7, name: 'Amanda Wilson', role: 'Baker', phone: '713-555-0007', email: 'amanda@emilybakes.com', hireDate: '2021-05-08' },
      { id: 8, name: 'David Martinez', role: 'Accountant', phone: '713-555-0008', email: 'david@emilybakes.com', hireDate: '2022-01-10' },
      { id: 9, name: 'Lisa Anderson', role: 'Sales Staff', phone: '713-555-0009', email: 'lisa@emilybakes.com', hireDate: '2023-09-05' }
    ]);

    setUsers([
      { id: 1, username: 'admin', email: 'admin@emilybakes.com', password: 'admin123', role: 'Admin', status: 'Active' },
      { id: 2, username: 'emily', email: 'emily@emilybakes.com', password: 'emily123', role: 'Manager', status: 'Active' },
      { id: 3, username: 'james', email: 'james@emilybakes.com', password: 'james123', role: 'Staff', status: 'Active' }
    ]);

    // Generate sample customers with more data
    const sampleCustomers = [];
    const today = new Date().toISOString().split('T')[0];
    
    // First, create customers with today's pickup orders
    const todayPickupCustomers = [
      {
        id: 1,
        firstName: 'Sarah',
        lastName: 'Johnson',
        phone: '713-555-0101',
        email: 'sarah.j@email.com',
        birthDate: '1990-05-15',
        streetAddress: '123 Main St',
        city: 'Houston',
        state: 'Texas',
        country: 'USA',
        zipcode: '77001',
        orders: [{
          orderId: 1001,
          cakeFlavor: 'Vanilla',
          cakeSize: '8-inch Round ($30)',
          icingColor: 'Pink',
          icingFlavor: 'White Buttercream',
          fillingLayer: 'Strawberry',
          numberOfLayers: '2',
          decoration: 'Buttercream Flowers',
          decorator: 'Emily Boudreaux',
          status: 'Completed',
          orderDate: '2025-11-10',
          pickupDate: today
        }]
      },
      {
        id: 2,
        firstName: 'Michael',
        lastName: 'Chen',
        phone: '713-555-0202',
        email: 'mchen@email.com',
        birthDate: '1985-08-22',
        streetAddress: '456 Oak Ave',
        city: 'Houston',
        state: 'Texas',
        country: 'USA',
        zipcode: '77002',
        orders: [{
          orderId: 1002,
          cakeFlavor: 'Chocolate',
          cakeSize: '10-inch Round ($60)',
          icingColor: 'Chocolate',
          icingFlavor: 'Chocolate Buttercream',
          fillingLayer: 'Chocolate Mousse',
          numberOfLayers: '3',
          decoration: 'Fondant Decorations',
          decorator: 'Sarah Decorator',
          status: 'Completed',
          orderDate: '2025-11-12',
          pickupDate: today
        }]
      },
      {
        id: 3,
        firstName: 'Emily',
        lastName: 'Rodriguez',
        phone: '713-555-0303',
        email: 'emily.r@email.com',
        birthDate: '1992-03-15',
        streetAddress: '789 Pine Rd',
        city: 'Houston',
        state: 'Texas',
        country: 'USA',
        zipcode: '77003',
        orders: [{
          orderId: 1003,
          cakeFlavor: 'Almond',
          cakeSize: '12-inch Round ($100)',
          icingColor: 'White',
          icingFlavor: 'Almond Buttercream',
          fillingLayer: 'Raspberry',
          numberOfLayers: '3',
          decoration: 'Silk Flowers',
          decorator: 'Emily Boudreaux',
          status: 'In Progress',
          orderDate: '2025-11-13',
          pickupDate: today
        }]
      },
      {
        id: 4,
        firstName: 'David',
        lastName: 'Williams',
        phone: '713-555-0404',
        email: 'dwilliams@email.com',
        birthDate: '1988-07-20',
        streetAddress: '321 Elm St',
        city: 'Houston',
        state: 'Texas',
        country: 'USA',
        zipcode: '77004',
        orders: [{
          orderId: 1004,
          cakeFlavor: 'Strawberry',
          cakeSize: '8-inch Round ($30)',
          icingColor: 'Pink',
          icingFlavor: 'White Buttercream',
          fillingLayer: 'Strawberry',
          numberOfLayers: '2',
          decoration: 'Buttercream Flowers',
          decorator: 'Mike Decorator',
          status: 'Completed',
          orderDate: '2025-11-14',
          pickupDate: today
        }]
      },
      {
        id: 5,
        firstName: 'Jessica',
        lastName: 'Martinez',
        phone: '713-555-0505',
        email: 'jmartinez@email.com',
        birthDate: '1995-11-08',
        streetAddress: '654 Maple Dr',
        city: 'Houston',
        state: 'Texas',
        country: 'USA',
        zipcode: '77005',
        orders: [{
          orderId: 1005,
          cakeFlavor: 'Chocolate',
          cakeSize: '6-inch Round ($20)',
          icingColor: 'Blue',
          icingFlavor: 'Chocolate Buttercream',
          fillingLayer: 'Chocolate Mousse',
          numberOfLayers: '2',
          decoration: 'Custom Theme',
          decorator: 'Sarah Decorator',
          status: 'Completed',
          orderDate: '2025-11-11',
          pickupDate: today
        }]
      },
      {
        id: 6,
        firstName: 'Robert',
        lastName: 'Taylor',
        phone: '713-555-0606',
        email: 'rtaylor@email.com',
        birthDate: '1980-04-12',
        streetAddress: '987 Cedar Ln',
        city: 'Houston',
        state: 'Texas',
        country: 'USA',
        zipcode: '77006',
        orders: [{
          orderId: 1006,
          cakeFlavor: 'Vanilla',
          cakeSize: '10-inch Round ($60)',
          icingColor: 'Purple',
          icingFlavor: 'White Chocolate Buttercream',
          fillingLayer: 'Lemon Curd',
          numberOfLayers: '3',
          decoration: 'Silk Flowers',
          decorator: 'Emily Boudreaux',
          status: 'In Progress',
          orderDate: '2025-11-15',
          pickupDate: today
        }]
      },
      {
        id: 7,
        firstName: 'Amanda',
        lastName: 'Anderson',
        phone: '713-555-0707',
        email: 'aanderson@email.com',
        birthDate: '1993-09-25',
        streetAddress: '147 Birch Ave',
        city: 'Houston',
        state: 'Texas',
        country: 'USA',
        zipcode: '77007',
        orders: [{
          orderId: 1007,
          cakeFlavor: 'Yellow',
          cakeSize: '12-inch Round ($100)',
          icingColor: 'Yellow',
          icingFlavor: 'White Buttercream',
          fillingLayer: 'Cream Cheese',
          numberOfLayers: '2',
          decoration: 'Fondant Decorations',
          decorator: 'Mike Decorator',
          status: 'Completed',
          orderDate: '2025-11-09',
          pickupDate: today
        }]
      },
      {
        id: 8,
        firstName: 'Christopher',
        lastName: 'Lee',
        phone: '713-555-0808',
        email: 'clee@email.com',
        birthDate: '1987-12-30',
        streetAddress: '258 Willow St',
        city: 'Houston',
        state: 'Texas',
        country: 'USA',
        zipcode: '77008',
        orders: [{
          orderId: 1008,
          cakeFlavor: 'Chocolate',
          cakeSize: '8-inch Round ($30)',
          icingColor: 'Green',
          icingFlavor: 'Cream Cheese',
          fillingLayer: 'Raspberry',
          numberOfLayers: '2',
          decoration: 'Edible Photos',
          decorator: 'Sarah Decorator',
          status: 'Completed',
          orderDate: '2025-11-08',
          pickupDate: today
        }]
      }
    ];
    
    sampleCustomers.push(...todayPickupCustomers);
    
    // Then add remaining customers
    for (let i = 9; i <= 421; i++) {
      const customer = {
        id: i,
        firstName: `Customer${i}`,
        lastName: `Last${i}`,
        phone: `713-555-${String(i).padStart(4, '0')}`,
        email: `customer${i}@email.com`,
        birthDate: '1990-05-15',
        streetAddress: `${i} Main St`,
        city: 'Houston',
        state: 'Texas',
        country: 'USA',
        zipcode: '77001',
        orders: []
      };
      
      // Add orders based on status distribution
      if (i <= 16) {
        customer.orders.push({
          orderId: i + 1000,
          cakeFlavor: 'Vanilla',
          cakeSize: '8-inch Round ($30)',
          icingColor: 'Pink',
          icingFlavor: 'White Buttercream',
          fillingLayer: 'Strawberry',
          numberOfLayers: '2',
          decoration: 'Buttercream Flowers',
          decorator: 'Emily Boudreaux',
          status: 'Pending',
          orderDate: '2025-11-15',
          pickupDate: '2025-11-20'
        });
      } else if (i <= 49) {
        customer.orders.push({
          orderId: i + 1000,
          cakeFlavor: 'Chocolate',
          cakeSize: '10-inch Round ($60)',
          icingColor: 'Chocolate',
          icingFlavor: 'Chocolate Buttercream',
          fillingLayer: 'Chocolate Mousse',
          numberOfLayers: '3',
          decoration: 'Fondant Decorations',
          decorator: 'Sarah Decorator',
          status: 'In Progress',
          orderDate: '2025-11-10',
          pickupDate: '2025-11-18'
        });
      } else if (i <= 200) {
        const monthAgo = new Date();
        monthAgo.setMonth(monthAgo.getMonth() - 1);
        customer.orders.push({
          orderId: i + 1000,
          cakeFlavor: 'Vanilla',
          cakeSize: '12-inch Round ($100)',
          icingColor: 'White',
          icingFlavor: 'White Buttercream',
          fillingLayer: 'Strawberry',
          numberOfLayers: '2',
          decoration: 'Silk Flowers',
          decorator: 'Mike Decorator',
          status: 'Completed',
          orderDate: monthAgo.toISOString().split('T')[0],
          pickupDate: monthAgo.toISOString().split('T')[0]
        });
      }
      
      sampleCustomers.push(customer);
    }
    
    setCustomers(sampleCustomers);
  }, []);

  const standardCakes = [
    { id: 1, name: 'Birthday Celebration', description: 'Classic vanilla cake with colorful decorations', price: 30, image: '🎂', flavor: 'Vanilla', size: '8-inch Round ($30)' },
    { id: 2, name: 'Almond Delight', description: 'Rich almond flavored cake with almond buttercream', price: 35, image: '🍰', flavor: 'Almond', size: '8-inch Round ($30)' },
    { id: 3, name: 'Lemon and Cream Cheese', description: 'Tangy lemon cake with smooth cream cheese frosting', price: 32, image: '🍋', flavor: 'Yellow', size: '8-inch Round ($30)' },
    { id: 4, name: 'Black Forest', description: 'Chocolate cake with cherry filling and whipped cream', price: 38, image: '🍒', flavor: 'Chocolate', size: '10-inch Round ($60)' },
    { id: 5, name: 'German Chocolate Cream Cheese', description: 'German chocolate with coconut pecan and cream cheese', price: 40, image: '🥥', flavor: 'Chocolate', size: '10-inch Round ($60)' },
    { id: 6, name: 'Chocolate Ganache', description: 'Decadent chocolate cake with rich ganache', price: 42, image: '🍫', flavor: 'Devils Food Chocolate', size: '10-inch Round ($60)' },
    { id: 7, name: 'Italian Cream', description: 'Traditional Italian cream cake with pecans', price: 36, image: '🌰', flavor: 'Vanilla', size: '8-inch Round ($30)' },
    { id: 8, name: 'Lemon Doberge', description: 'Multi-layered lemon cake with lemon pudding', price: 45, image: '🍋', flavor: 'Yellow', size: '10-inch Round ($60)' },
    { id: 9, name: 'Chocolate Doberge', description: 'Multi-layered chocolate cake with chocolate pudding', price: 45, image: '🍫', flavor: 'Chocolate', size: '10-inch Round ($60)' },
    { id: 10, name: 'Pecan Praline Cream Cheese', description: 'Southern pecan praline with cream cheese', price: 38, image: '🥧', flavor: 'Vanilla', size: '8-inch Round ($30)' },
    { id: 11, name: 'Chocolate Banana', description: 'Chocolate cake with fresh banana filling', price: 34, image: '🍌', flavor: 'Chocolate', size: '8-inch Round ($30)' },
    { id: 12, name: 'Strawberry Delight', description: 'Strawberry cake with fresh strawberry filling', price: 36, image: '🍓', flavor: 'Strawberry', size: '8-inch Round ($30)' },
    { id: 13, name: 'Red Velvet Classic', description: 'Rich red velvet with cream cheese frosting', price: 40, image: '❤️', flavor: 'Devils Food Chocolate', size: '10-inch Round ($60)' },
    { id: 14, name: 'Carrot Cake Supreme', description: 'Moist carrot cake with cream cheese icing', price: 38, image: '🥕', flavor: 'Yellow', size: '8-inch Round ($30)' },
    { id: 15, name: 'Coconut Paradise', description: 'Coconut cake with coconut cream filling', price: 36, image: '🥥', flavor: 'Vanilla', size: '8-inch Round ($30)' },
    { id: 16, name: 'Raspberry Chocolate', description: 'Chocolate layers with raspberry mousse', price: 42, image: '🍫', flavor: 'Chocolate', size: '10-inch Round ($60)' },
    { id: 17, name: 'Tiramisu Cake', description: 'Coffee-soaked layers with mascarpone cream', price: 45, image: '☕', flavor: 'Vanilla', size: '10-inch Round ($60)' },
    { id: 18, name: 'Cookies and Cream', description: 'Vanilla cake with Oreo buttercream', price: 38, image: '🍪', flavor: 'Vanilla', size: '8-inch Round ($30)' },
    { id: 19, name: 'Funfetti Birthday', description: 'Vanilla cake with rainbow sprinkles', price: 32, image: '🎉', flavor: 'Vanilla', size: '8-inch Round ($30)' },
    { id: 20, name: 'Salted Caramel', description: 'Vanilla cake with salted caramel filling', price: 40, image: '🍮', flavor: 'Vanilla', size: '10-inch Round ($60)' },
    { id: 21, name: 'Peanut Butter Cup', description: 'Chocolate cake with peanut butter frosting', price: 42, image: '🥜', flavor: 'Chocolate', size: '10-inch Round ($60)' },
    { id: 22, name: 'Marble Delight', description: 'Swirled vanilla and chocolate cake', price: 35, image: '🎨', flavor: 'Vanilla', size: '8-inch Round ($30)' },
    { id: 23, name: 'Key Lime', description: 'Tangy lime cake with lime cream cheese', price: 36, image: '🍋', flavor: 'Yellow', size: '8-inch Round ($30)' },
    { id: 24, name: 'Champagne Celebration', description: 'Light champagne cake with berry filling', price: 48, image: '🥂', flavor: 'Vanilla', size: '10-inch Round ($60)' }
  ];

  const cakeFlavors = ['Vanilla', 'Almond', 'Yellow', 'Devils Food Chocolate', 'Chocolate', 'Strawberry'];
  const cakeSizes = ['6-inch Round ($20)', '8-inch Round ($30)', '10-inch Round ($60)', '12-inch Round ($100)'];
  const icingColors = ['White', 'Pink', 'Blue', 'Purple', 'Yellow', 'Green', 'Red', 'Orange', 'Brown', 'Black'];
  const icingFlavors = ['White Buttercream', 'Chocolate Buttercream', 'Almond Buttercream', 'Cream Cheese'];
  const fillingLayers = ['White Buttercream', 'Chocolate Buttercream', 'Cream Cheese', 'Lemon Curd', 'Strawberry', 'Raspberry'];
  const decorationOptions = ['Buttercream Flowers', 'Fondant Decorations', 'Silk Flowers', 'Edible Photos', 'Custom Theme'];

  const openModal = (type, item = null) => {
    setModalType(type);
    setEditingItem(item);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingItem(null);
    setShowImageUpload(false);
    setUploadedImage(null);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    const newOrder = {
      orderId: Date.now(),
      layers: cakeLayers.map((layer, index) => ({
        layerNumber: index + 1,
        cakeFlavor: formData.get(`cakeFlavor_${layer.id}`),
        cakeSize: formData.get(`cakeSize_${layer.id}`),
        icingColor: formData.get(`icingColor_${layer.id}`),
        icingFlavor: formData.get(`icingFlavor_${layer.id}`),
        fillingLayer: formData.get(`fillingLayer_${layer.id}`),
        decoration: formData.get(`decoration_${layer.id}`)
      })),
      numberOfLayers: cakeLayers.length.toString(),
      decorator: formData.get('decorator'),
      hasImageDecor: showImageUpload,
      imageDecor: uploadedImage,
      notes: formData.get('notes') || '',
      status: 'Pending',
      orderDate: new Date().toISOString().split('T')[0],
      pickupDate: formData.get('pickupDate') || '',
      // Keep legacy format for display
      cakeFlavor: formData.get(`cakeFlavor_${cakeLayers[0].id}`),
      cakeSize: formData.get(`cakeSize_${cakeLayers[0].id}`),
      icingColor: formData.get(`icingColor_${cakeLayers[0].id}`),
      icingFlavor: formData.get(`icingFlavor_${cakeLayers[0].id}`),
      fillingLayer: formData.get(`fillingLayer_${cakeLayers[0].id}`),
      decoration: formData.get(`decoration_${cakeLayers[0].id}`)
    };

    if (customerType === 'existing' && selectedCustomer) {
      const updatedCustomers = customers.map(c => 
        c.id === selectedCustomer.id 
          ? { ...c, orders: [...c.orders, newOrder] }
          : c
      );
      setCustomers(updatedCustomers);
    } else {
      const customerData = {
        id: Date.now(),
        firstName: formData.get('firstName'),
        lastName: formData.get('lastName'),
        phone: formData.get('phone'),
        email: formData.get('email'),
        birthDate: formData.get('birthDate'),
        streetAddress: formData.get('streetAddress'),
        city: formData.get('city'),
        state: formData.get('state'),
        country: formData.get('country'),
        zipcode: formData.get('zipcode'),
        orders: [newOrder]
      };
      setCustomers([...customers, customerData]);
    }
    
    e.target.reset();
    setShowImageUpload(false);
    setUploadedImage(null);
    setCustomerType('new');
    setSelectedCustomer(null);
    setSelectedStandardCake('');
    setCakeLayers([{ id: 1, flavor: '', size: '', icingColor: '', icingFlavor: '', filling: '' }]);
    alert('Order submitted successfully!');
  };

  const handleStandardCakeSelect = (e) => {
    const cakeId = parseInt(e.target.value);
    setSelectedStandardCake(e.target.value);
    const cake = standardCakes.find(c => c.id === cakeId);
    
    if (cake) {
      // Auto-fill form based on standard cake selection
      // This is a visual indicator - the actual form fields will be set
    }
  };

  const selectStandardCake = (cakeId) => {
    const cake = standardCakes.find(c => c.id === cakeId);
    if (cake) {
      setSelectedStandardCake(cakeId.toString());
      setActiveTab('orders');
      // Small delay to ensure tab is active before scrolling
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 100);
    }
  };

  const addCakeLayer = () => {
    if (cakeLayers.length < 6) {
      setCakeLayers([...cakeLayers, { 
        id: Date.now(), 
        flavor: '', 
        size: '', 
        icingColor: '', 
        icingFlavor: '', 
        filling: '' 
      }]);
    }
  };

  const removeCakeLayer = (layerId) => {
    if (cakeLayers.length > 1) {
      setCakeLayers(cakeLayers.filter(layer => layer.id !== layerId));
    }
  };

  const handleSubmitEmployee = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newEmployee = {
      id: editingItem ? editingItem.id : Date.now(),
      name: formData.get('name'),
      role: formData.get('role'),
      phone: formData.get('phone'),
      email: formData.get('email'),
      hireDate: formData.get('hireDate')
    };

    if (editingItem) {
      setEmployees(employees.map(emp => emp.id === editingItem.id ? newEmployee : emp));
    } else {
      setEmployees([...employees, newEmployee]);
    }
    setEditingItem(null);
    e.target.reset();
  };

  const handleEditCustomer = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const updatedCustomer = {
      ...editingItem,
      firstName: formData.get('firstName'),
      lastName: formData.get('lastName'),
      phone: formData.get('phone'),
      email: formData.get('email'),
      birthDate: formData.get('birthDate'),
      streetAddress: formData.get('streetAddress'),
      city: formData.get('city'),
      state: formData.get('state'),
      country: formData.get('country'),
      zipcode: formData.get('zipcode')
    };

    setCustomers(customers.map(c => c.id === editingItem.id ? updatedCustomer : c));
    closeModal();
  };

  const deleteEmployee = (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      setEmployees(employees.filter(emp => emp.id !== id));
    }
  };

  const handleSubmitUser = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newUser = {
      id: editingUser ? editingUser.id : Date.now(),
      username: formData.get('username'),
      email: formData.get('email'),
      password: formData.get('password'),
      role: formData.get('role'),
      status: formData.get('status')
    };

    if (editingUser) {
      setUsers(users.map(user => user.id === editingUser.id ? newUser : user));
    } else {
      setUsers([...users, newUser]);
    }
    setEditingUser(null);
    e.target.reset();
  };

  const deleteUser = (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter(user => user.id !== id));
    }
  };

  const downloadReport = () => {
    const salesData = getSalesData();
    let reportText = `Emily Bakes Cakes - ${reportType.toUpperCase()} Sales Report\n\n`;
    
    if (reportType === 'daily') {
      reportText += `Date: ${selectedDate}\n`;
    } else if (reportType === 'monthly') {
      reportText += `Month: ${selectedMonth}\n`;
    } else {
      reportText += `Year: ${selectedYear}\n`;
    }
    
    reportText += `Total Orders: ${salesData.count}\n`;
    reportText += `Total Sales: ${salesData.totalSales}\n\n`;
    reportText += `Order Details:\n`;
    reportText += `${'='.repeat(80)}\n`;
    
    salesData.orders.forEach((order, index) => {
      const customer = customers.find(c => c.orders.some(o => o.orderId === order.orderId));
      reportText += `${index + 1}. Order #${order.orderId}\n`;
      reportText += `   Customer: ${customer?.firstName} ${customer?.lastName}\n`;
      reportText += `   Date: ${order.orderDate}\n`;
      reportText += `   Cake: ${order.cakeFlavor} - ${order.cakeSize}\n`;
      reportText += `   Price: ${extractPrice(order.cakeSize)}\n`;
      reportText += `   Status: ${order.status}\n`;
      reportText += `   Decorator: ${order.decorator}\n\n`;
    });
    
    const blob = new Blob([reportText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sales_report_${reportType}_${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const extractPrice = (sizeString) => {
    const match = sizeString.match(/\$(\d+)\)/);
    return match ? parseInt(match[1]) : 0;
  };

  const getSalesData = () => {
    const allOrders = customers.flatMap(c => c.orders || []);
    
    if (reportType === 'daily') {
      const dailyOrders = allOrders.filter(o => o.orderDate === selectedDate);
      const totalSales = dailyOrders.reduce((sum, o) => sum + extractPrice(o.cakeSize), 0);
      return { orders: dailyOrders, totalSales, count: dailyOrders.length };
    } else if (reportType === 'monthly') {
      const monthlyOrders = allOrders.filter(o => o.orderDate && o.orderDate.startsWith(selectedMonth));
      const totalSales = monthlyOrders.reduce((sum, o) => sum + extractPrice(o.cakeSize), 0);
      return { orders: monthlyOrders, totalSales, count: monthlyOrders.length };
    } else {
      const yearlyOrders = allOrders.filter(o => o.orderDate && o.orderDate.startsWith(selectedYear));
      const totalSales = yearlyOrders.reduce((sum, o) => sum + extractPrice(o.cakeSize), 0);
      return { orders: yearlyOrders, totalSales, count: yearlyOrders.length };
    }
  };

  const getOrderStats = () => {
    const allOrders = customers.flatMap(c => c.orders || []);
    const pending = allOrders.filter(o => o.status === 'Pending').length;
    const inProgress = allOrders.filter(o => o.status === 'In Progress').length;
    const completed = allOrders.filter(o => o.status === 'Completed').length;
    return { pending, inProgress, completed, total: allOrders.length };
  };

  const stats = getOrderStats();
  const decorators = employees.filter(emp => emp.role === 'Decorator' || emp.role === 'Owner/Chief Decorator');

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50">
      <header className="bg-white shadow-md border-b-4 border-pink-400">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Camera className="w-10 h-10 text-pink-600" />
              <div>
                <h1 className="text-3xl font-bold text-gray-800">Emily Bakes Cakes</h1>
                <p className="text-sm text-gray-600">Custom Order Management System</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">Houston, Texas</p>
              <p className="text-xs text-gray-500">European-Style Custom Cakes</p>
            </div>
          </div>
        </div>
      </header>

      <nav className="bg-white shadow-sm">
        <div className="container mx-auto px-6">
          <div className="flex space-x-8 overflow-x-auto">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: ShoppingCart },
              { id: 'orders', label: 'Create Order', icon: Cake },
              { id: 'customers', label: 'Customers', icon: Users },
              { id: 'products', label: 'Products', icon: Package },
              { id: 'employees', label: 'Employees', icon: UserCircle },
              { id: 'reports', label: 'Reports', icon: BarChart3 }
            ].map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 px-2 border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-pink-600 text-pink-600'
                      : 'border-transparent text-gray-600 hover:text-pink-600'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium whitespace-nowrap">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-6 py-8">
        {activeTab === 'dashboard' && (
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Dashboard Overview</h2>
            
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-gray-800">Today's Pickup Orders</h3>
                <span className="text-sm text-gray-500">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Order ID</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Customer</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Phone</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Cake Details</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Decorator</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Pickup Time</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {customers
                      .filter(c => c.orders.some(o => o.pickupDate === new Date().toISOString().split('T')[0]))
                      .slice(0, 6)
                      .map(customer => 
                        customer.orders
                          .filter(o => o.pickupDate === new Date().toISOString().split('T')[0])
                          .map(order => (
                            <tr key={order.orderId} className="hover:bg-gray-50">
                              <td className="px-4 py-3 text-sm font-medium text-gray-900">#{order.orderId}</td>
                              <td className="px-4 py-3">
                                <div className="text-sm font-medium text-gray-900">{customer.firstName} {customer.lastName}</div>
                                <div className="text-xs text-gray-500">{customer.email}</div>
                              </td>
                              <td className="px-4 py-3 text-sm text-gray-600">{customer.phone}</td>
                              <td className="px-4 py-3">
                                <div className="text-sm text-gray-900">{order.cakeFlavor} - {order.cakeSize}</div>
                                <div className="text-xs text-gray-500">{order.icingFlavor}, {order.numberOfLayers} layers</div>
                              </td>
                              <td className="px-4 py-3 text-sm text-gray-600">{order.decorator}</td>
                              <td className="px-4 py-3 text-sm text-gray-600">
                                <div className="flex items-center">
                                  <Calendar className="w-4 h-4 mr-1 text-pink-600" />
                                  2:00 PM
                                </div>
                              </td>
                              <td className="px-4 py-3">
                                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                  order.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                                }`}>
                                  {order.status === 'Completed' ? 'Ready' : 'In Progress'}
                                </span>
                              </td>
                            </tr>
                          ))
                      )}
                    {customers.filter(c => c.orders.some(o => o.pickupDate === new Date().toISOString().split('T')[0])).length === 0 && (
                      <tr>
                        <td colSpan="7" className="px-4 py-8 text-center text-gray-500">
                          No pickup orders scheduled for today
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-yellow-500">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">Pending Orders</p>
                    <p className="text-3xl font-bold text-gray-800">16</p>
                  </div>
                  <Calendar className="w-12 h-12 text-yellow-500 opacity-50" />
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">In Progress</p>
                    <p className="text-3xl font-bold text-gray-800">33</p>
                  </div>
                  <Cake className="w-12 h-12 text-blue-500 opacity-50" />
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">Completed</p>
                    <p className="text-3xl font-bold text-gray-800">1,255</p>
                  </div>
                  <ShoppingCart className="w-12 h-12 text-green-500 opacity-50" />
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-pink-500">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">Total Customers</p>
                    <p className="text-3xl font-bold text-gray-800">421</p>
                  </div>
                  <Users className="w-12 h-12 text-pink-500 opacity-50" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Sales Overview</h3>
                <div className="h-80">
                  <svg viewBox="0 0 400 300" className="w-full h-full">
                    <defs>
                      <linearGradient id="salesGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" style={{ stopColor: '#ec4899', stopOpacity: 0.3 }} />
                        <stop offset="100%" style={{ stopColor: '#ec4899', stopOpacity: 0 }} />
                      </linearGradient>
                    </defs>
                    
                    <line x1="40" y1="20" x2="40" y2="260" stroke="#e5e7eb" strokeWidth="2" />
                    <line x1="40" y1="260" x2="380" y2="260" stroke="#e5e7eb" strokeWidth="2" />
                    
                    <text x="20" y="30" fontSize="12" fill="#6b7280">$50k</text>
                    <text x="20" y="90" fontSize="12" fill="#6b7280">$40k</text>
                    <text x="20" y="150" fontSize="12" fill="#6b7280">$30k</text>
                    <text x="20" y="210" fontSize="12" fill="#6b7280">$20k</text>
                    <text x="20" y="265" fontSize="12" fill="#6b7280">$10k</text>
                    
                    <text x="50" y="280" fontSize="12" fill="#6b7280">Jan</text>
                    <text x="100" y="280" fontSize="12" fill="#6b7280">Feb</text>
                    <text x="150" y="280" fontSize="12" fill="#6b7280">Mar</text>
                    <text x="200" y="280" fontSize="12" fill="#6b7280">Apr</text>
                    <text x="250" y="280" fontSize="12" fill="#6b7280">May</text>
                    <text x="300" y="280" fontSize="12" fill="#6b7280">Jun</text>
                    
                    <polyline
                      fill="url(#salesGradient)"
                      stroke="none"
                      points="40,260 60,180 110,140 160,160 210,100 260,120 310,80 360,90 360,260 40,260"
                    />
                    
                    <polyline
                      fill="none"
                      stroke="#ec4899"
                      strokeWidth="3"
                      points="60,180 110,140 160,160 210,100 260,120 310,80 360,90"
                    />
                    
                    <circle cx="60" cy="180" r="4" fill="#ec4899" />
                    <circle cx="110" cy="140" r="4" fill="#ec4899" />
                    <circle cx="160" cy="160" r="4" fill="#ec4899" />
                    <circle cx="210" cy="100" r="4" fill="#ec4899" />
                    <circle cx="260" cy="120" r="4" fill="#ec4899" />
                    <circle cx="310" cy="80" r="4" fill="#ec4899" />
                    <circle cx="360" cy="90" r="4" fill="#ec4899" />
                  </svg>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-xs text-gray-500">This Month</p>
                    <p className="text-lg font-bold text-gray-800">$42,500</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Last Month</p>
                    <p className="text-lg font-bold text-gray-800">$38,200</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Growth</p>
                    <p className="text-lg font-bold text-green-600">+11.2%</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Recent Orders</h3>
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {customers.slice(0, 8).map(customer => 
                    customer.orders.map(order => (
                      <div key={order.orderId} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-semibold text-gray-800">{customer.firstName} {customer.lastName}</p>
                          <p className="text-sm text-gray-600">{order.cakeFlavor} - {order.cakeSize}</p>
                          <p className="text-xs text-gray-500">Decorator: {order.decorator}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          order.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                          order.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {order.status}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Create Custom Cake Order</h2>
            
            <div className="bg-white rounded-lg shadow-md p-8 max-w-4xl mx-auto">
              <form onSubmit={handleSubmitOrder} className="space-y-6">
                <div className="border-b pb-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Customer Type</h3>
                  <div className="flex items-center space-x-6">
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input 
                        type="radio" 
                        name="customerType" 
                        value="new" 
                        checked={customerType === 'new'} 
                        onChange={() => {
                          setCustomerType('new');
                          setSelectedCustomer(null);
                        }}
                        className="w-4 h-4 text-pink-600" 
                      />
                      <span className="text-sm font-medium text-gray-700">New Customer</span>
                    </label>
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input 
                        type="radio" 
                        name="customerType" 
                        value="existing" 
                        checked={customerType === 'existing'} 
                        onChange={() => setCustomerType('existing')}
                        className="w-4 h-4 text-pink-600" 
                      />
                      <span className="text-sm font-medium text-gray-700">Existing Customer</span>
                    </label>
                  </div>
                </div>

                {customerType === 'existing' ? (
                  <div className="border-b pb-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Select Customer</h3>
                    <select 
                      value={selectedCustomer?.id || ''} 
                      onChange={(e) => {
                        const customer = customers.find(c => c.id === parseInt(e.target.value));
                        setSelectedCustomer(customer);
                      }}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500"
                    >
                      <option value="">Select a customer...</option>
                      {customers.map(customer => (
                        <option key={customer.id} value={customer.id}>
                          {customer.firstName} {customer.lastName} - {customer.phone} - {customer.email}
                        </option>
                      ))}
                    </select>
                    {selectedCustomer && (
                      <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                        <p className="text-sm font-medium text-gray-700">Customer Details:</p>
                        <p className="text-sm text-gray-600">{selectedCustomer.firstName} {selectedCustomer.lastName}</p>
                        <p className="text-sm text-gray-600">{selectedCustomer.phone} | {selectedCustomer.email}</p>
                        <p className="text-sm text-gray-600">{selectedCustomer.streetAddress}, {selectedCustomer.city}, {selectedCustomer.state} {selectedCustomer.zipcode}</p>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="border-b pb-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Customer Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                        <input type="text" name="firstName" required className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                        <input type="text" name="lastName" required className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                        <input type="tel" name="phone" required className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                        <input type="email" name="email" required className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Birth Date</label>
                        <input type="date" name="birthDate" required className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Street Address</label>
                        <input type="text" name="streetAddress" required className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
                        <input type="text" name="city" required className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">State</label>
                        <input type="text" name="state" required className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Country</label>
                        <input type="text" name="country" required className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Zipcode</label>
                        <input type="text" name="zipcode" required className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                      </div>
                    </div>
                  </div>
                )}

                <div className="border-t pt-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Cake Details</h3>
                  
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Standard Cake (Optional)</label>
                    <select 
                      value={selectedStandardCake} 
                      onChange={handleStandardCakeSelect}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500"
                    >
                      <option value="">Select a standard cake or customize below...</option>
                      {standardCakes.map(cake => (
                        <option key={cake.id} value={cake.id}>
                          {cake.name} - ${cake.price} - {cake.description}
                        </option>
                      ))}
                    </select>
                    {selectedStandardCake && (
                      <p className="mt-2 text-sm text-gray-600">Selected standard cake. You can still customize the details below.</p>
                    )}
                  </div>

                  {cakeLayers.map((layer, index) => (
                    <div key={layer.id} className="mb-8 p-6 bg-gray-50 rounded-lg border-2 border-gray-200">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="text-md font-semibold text-gray-800">Layer {index + 1}</h4>
                        {cakeLayers.length > 1 && (
                          <button 
                            type="button"
                            onClick={() => removeCakeLayer(layer.id)}
                            className="text-red-600 hover:text-red-800 flex items-center space-x-1"
                          >
                            <Trash2 className="w-4 h-4" />
                            <span className="text-sm">Remove Layer</span>
                          </button>
                        )}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Cake Flavor *</label>
                          <select name={`cakeFlavor_${layer.id}`} required className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                            <option value="">Select flavor</option>
                            {cakeFlavors.map(flavor => <option key={flavor} value={flavor}>{flavor}</option>)}
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Cake Size *</label>
                          <select name={`cakeSize_${layer.id}`} required className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                            <option value="">Select size</option>
                            {cakeSizes.map(size => <option key={size} value={size}>{size}</option>)}
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Icing Color *</label>
                          <select name={`icingColor_${layer.id}`} required className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                            <option value="">Select color</option>
                            {icingColors.map(color => <option key={color} value={color}>{color}</option>)}
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Icing Flavor *</label>
                          <select name={`icingFlavor_${layer.id}`} required className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                            <option value="">Select flavor</option>
                            {icingFlavors.map(flavor => <option key={flavor} value={flavor}>{flavor}</option>)}
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Filling Layer *</label>
                          <select name={`fillingLayer_${layer.id}`} required className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                            <option value="">Select filling</option>
                            {fillingLayers.map(filling => <option key={filling} value={filling}>{filling}</option>)}
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Decoration *</label>
                          <select name={`decoration_${layer.id}`} required className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                            <option value="">Select decoration</option>
                            {decorationOptions.map(decoration => <option key={decoration} value={decoration}>{decoration}</option>)}
                          </select>
                        </div>
                      </div>

                      {index === 0 && (
                        <div className="mt-6">
                          <label className="block text-sm font-medium text-gray-700 mb-2">Image Decoration</label>
                          <div className="flex items-center space-x-4">
                            <label className="flex items-center space-x-2 cursor-pointer">
                              <input type="radio" name="imageDecorOption" value="no" checked={!showImageUpload} onChange={() => { setShowImageUpload(false); setUploadedImage(null); }} className="w-4 h-4" />
                              <span className="text-sm text-gray-700">No Image</span>
                            </label>
                            <label className="flex items-center space-x-2 cursor-pointer">
                              <input type="radio" name="imageDecorOption" value="yes" checked={showImageUpload} onChange={() => setShowImageUpload(true)} className="w-4 h-4" />
                              <span className="text-sm text-gray-700">Add Image</span>
                            </label>
                          </div>
                          
                          {showImageUpload && (
                            <div className="mt-4 p-4 border-2 border-dashed border-pink-300 rounded-lg bg-pink-50">
                              <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" id="imageUpload" />
                              <label htmlFor="imageUpload" className="flex items-center space-x-2 px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700 cursor-pointer">
                                <Upload className="w-5 h-5" />
                                <span>Choose Image</span>
                              </label>
                              {uploadedImage && (
                                <div className="mt-4 relative">
                                  <img src={uploadedImage} alt="Preview" className="max-w-xs max-h-48 rounded-lg shadow-md" />
                                  <button type="button" onClick={() => setUploadedImage(null)} className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full">
                                    <X className="w-4 h-4" />
                                  </button>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  ))}

                  {cakeLayers.length < 6 && (
                    <div className="mb-6">
                      <button 
                        type="button"
                        onClick={addCakeLayer}
                        className="w-full py-3 px-6 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-semibold flex items-center justify-center space-x-2"
                      >
                        <Cake className="w-5 h-5" />
                        <span>Add Layer ({cakeLayers.length}/6)</span>
                      </button>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Select Decorator *</label>
                      <select name="decorator" required className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                        <option value="">Select decorator</option>
                        {decorators.map(decorator => <option key={decorator.id} value={decorator.name}>{decorator.name}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Pickup Date</label>
                      <input type="date" name="pickupDate" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                    </div>
                  </div>
                  
                  <div className="mt-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Additional Notes</label>
                    <textarea name="notes" rows="4" className="w-full px-4 py-2 border border-gray-300 rounded-lg"></textarea>
                  </div>
                </div>
                
                <div className="pt-6">
                  <button type="submit" className="w-full bg-pink-600 text-white py-3 px-6 rounded-lg hover:bg-pink-700 transition-colors font-semibold text-lg">Submit Order</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {activeTab === 'customers' && (
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Customer Information</h2>
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <div className="relative">
                <Search className="w-5 h-5 absolute left-3 top-3 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search customers..." 
                  value={searchTerm} 
                  onChange={(e) => setSearchTerm(e.target.value)} 
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg" 
                />
              </div>
            </div>
            
            <div className="space-y-6">
              {customers
                .filter(c => c.firstName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            c.lastName.toLowerCase().includes(searchTerm.toLowerCase()))
                .map(customer => (
                <div key={customer.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="bg-gradient-to-r from-pink-500 to-purple-500 p-6">
                    <div className="flex justify-between items-start">
                      <div className="text-white">
                        <h3 className="text-2xl font-bold">{customer.firstName} {customer.lastName}</h3>
                        <div className="mt-2 space-y-1 text-sm">
                          <div className="flex items-center space-x-2">
                            <Phone className="w-4 h-4" />
                            <span>{customer.phone}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Mail className="w-4 h-4" />
                            <span>{customer.email}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Calendar className="w-4 h-4" />
                            <span>Birth: {customer.birthDate}</span>
                          </div>
                          <div className="mt-2 pt-2 border-t border-white border-opacity-30">
                            <p>{customer.streetAddress}</p>
                            <p>{customer.city}, {customer.state} {customer.zipcode}</p>
                          </div>
                        </div>
                      </div>
                      <button onClick={() => openModal('editCustomer', customer)} className="bg-white text-pink-600 px-4 py-2 rounded-lg hover:bg-pink-50">
                        <Edit2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <div className="p-6">
                    <h4 className="text-lg font-semibold text-gray-800 mb-4">Order History</h4>
                    {customer.orders && customer.orders.length > 0 ? (
                      <div className="space-y-3">
                        {customer.orders.map(order => (
                          <div key={order.orderId} className="border rounded-lg p-4 bg-gray-50">
                            <div className="flex justify-between items-start mb-2">
                              <div>
                                <p className="font-semibold">Order #{order.orderId}</p>
                                <p className="text-sm text-gray-600">Date: {order.orderDate}</p>
                              </div>
                              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                order.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                                order.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                                'bg-green-100 text-green-800'
                              }`}>{order.status}</span>
                            </div>
                            <div className="grid grid-cols-2 gap-2 text-sm text-gray-600 mt-3">
                              <p><span className="font-medium">Cake:</span> {order.cakeFlavor}</p>
                              <p><span className="font-medium">Size:</span> {order.cakeSize}</p>
                              <p><span className="font-medium">Decorator:</span> {order.decorator}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-gray-500 italic">No orders yet</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'customers' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="px-6 py-4 bg-gray-50 border-b">
                <h3 className="text-lg font-semibold text-gray-800">Customer List</h3>
              </div>
              <div className="overflow-auto max-h-[600px]">
                <table className="w-full">
                  <thead className="bg-gray-50 sticky top-0">
                    <tr>
                      <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Name</th>
                      <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Phone</th>
                      <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Orders</th>
                      <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {customers.map(customer => (
                      <tr key={customer.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 text-gray-900">{customer.firstName} {customer.lastName}</td>
                        <td className="px-6 py-4 text-gray-600">{customer.phone}</td>
                        <td className="px-6 py-4 text-gray-600">
                          {customer.orders && customer.orders.length > 0 
                            ? customer.orders.map(order => `#${order.orderId}`).join(', ')
                            : 'No orders'}
                        </td>
                        <td className="px-6 py-4">
                          <button className="px-4 py-2 bg-pink-600 text-white text-sm rounded hover:bg-pink-700">
                            View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-6">Most Ordered Products</h3>
              <div className="space-y-4">
                {(() => {
                  const flavorCount = {};
                  customers.forEach(customer => {
                    customer.orders?.forEach(order => {
                      const flavor = order.cakeFlavor;
                      if (flavor) {
                        flavorCount[flavor] = (flavorCount[flavor] || 0) + 1;
                      }
                    });
                  });
                  
                  const sortedFlavors = Object.entries(flavorCount)
                    .sort((a, b) => b[1] - a[1])
                    .slice(0, 6);
                  
                  const maxCount = sortedFlavors[0]?.[1] || 1;
                  
                  return sortedFlavors.map(([flavor, count], index) => {
                    const percentage = (count / maxCount) * 100;
                    const colors = [
                      'bg-pink-500',
                      'bg-purple-500',
                      'bg-blue-500',
                      'bg-green-500',
                      'bg-yellow-500',
                      'bg-orange-500'
                    ];
                    
                    return (
                      <div key={flavor}>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-medium text-gray-700">{flavor}</span>
                          <span className="text-sm font-bold text-gray-900">{count} orders</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-6 overflow-hidden">
                          <div 
                            className={`h-full ${colors[index]} rounded-full flex items-center justify-end pr-3 transition-all duration-500`}
                            style={{ width: `${percentage}%` }}
                          >
                            <span className="text-xs font-semibold text-white">{Math.round(percentage)}%</span>
                          </div>
                        </div>
                      </div>
                    );
                  });
                })()}
              </div>

              <div className="mt-8 pt-6 border-t">
                <h4 className="text-sm font-semibold text-gray-700 mb-4">Top Cake Sizes</h4>
                <div className="grid grid-cols-2 gap-4">
                  {(() => {
                    const sizeCount = {};
                    customers.forEach(customer => {
                      customer.orders?.forEach(order => {
                        const size = order.cakeSize;
                        if (size) {
                          sizeCount[size] = (sizeCount[size] || 0) + 1;
                        }
                      });
                    });
                    
                    return Object.entries(sizeCount)
                      .sort((a, b) => b[1] - a[1])
                      .slice(0, 4)
                      .map(([size, count]) => (
                        <div key={size} className="bg-gradient-to-br from-pink-50 to-purple-50 p-4 rounded-lg border border-pink-200">
                          <p className="text-xs text-gray-600 mb-1">Size</p>
                          <p className="text-sm font-semibold text-gray-800 truncate">{size.split('(')[0]}</p>
                          <p className="text-lg font-bold text-pink-600 mt-2">{count}</p>
                        </div>
                      ));
                  })()}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Standard Cake Products</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {standardCakes.map(cake => (
                <div key={cake.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
                  <div className="bg-gradient-to-br from-pink-100 to-purple-100 p-8 flex items-center justify-center h-32">
                    <span className="text-6xl">{cake.image}</span>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{cake.name}</h3>
                    <p className="text-gray-600 text-sm mb-4 h-12">{cake.description}</p>
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-2xl font-bold text-pink-600">${cake.price}</span>
                      <span className="text-sm text-gray-500">Base price</span>
                    </div>
                    <button 
                      onClick={() => selectStandardCake(cake.id)}
                      className="w-full bg-pink-600 text-white py-2 px-4 rounded-lg hover:bg-pink-700 transition-colors font-semibold"
                    >
                      Select
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'employees' && (
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Employee Management</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="h-full">
                <div className="bg-white rounded-lg shadow-md p-6 h-full flex flex-col">
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">{editingItem ? 'Edit' : 'Add'} Employee</h3>
                  <form onSubmit={handleSubmitEmployee} className="space-y-4 flex-1 flex flex-col">
                    <div className="flex-1 space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                        <input type="text" name="name" defaultValue={editingItem?.name} required className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Role *</label>
                        <select name="role" defaultValue={editingItem?.role} required className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                          <option value="">Select role</option>
                          <option value="Decorator">Decorator</option>
                          <option value="Baker">Baker</option>
                          <option value="Manager">Manager</option>
                          <option value="Owner">Owner</option>
                          <option value="Sales Staff">Sales Staff</option>
                          <option value="Accountant">Accountant</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Phone *</label>
                        <input type="tel" name="phone" defaultValue={editingItem?.phone} required className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                        <input type="email" name="email" defaultValue={editingItem?.email} required className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Hire Date *</label>
                        <input type="date" name="hireDate" defaultValue={editingItem?.hireDate} required className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                      </div>
                    </div>
                    <div className="flex flex-col gap-2 pt-4 mt-auto">
                      {editingItem && (
                        <button type="button" onClick={() => setEditingItem(null)} className="w-full px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">Cancel</button>
                      )}
                      <button type="submit" className="w-full px-6 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700">{editingItem ? 'Update' : 'Add'} Employee</button>
                    </div>
                  </form>
                </div>
              </div>
              
              <div className="h-full">
                <div className="bg-white rounded-lg shadow-md overflow-hidden h-full flex flex-col">
                  <div className="px-6 py-4 bg-gray-50 border-b">
                    <h3 className="text-xl font-semibold text-gray-800">Employee List ({employees.length})</h3>
                  </div>
                  <div className="overflow-auto flex-1">
                    <table className="w-full">
                      <thead className="bg-gray-50 sticky top-0">
                        <tr>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Role</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Contact</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {employees.map(employee => (
                          <tr key={employee.id} className={`hover:bg-gray-50 ${editingItem?.id === employee.id ? 'bg-pink-50' : ''}`}>
                            <td className="px-4 py-3">
                              <div className="flex items-center">
                                <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center flex-shrink-0">
                                  <UserCircle className="w-5 h-5 text-pink-600" />
                                </div>
                                <div className="ml-3">
                                  <div className="font-medium text-gray-900 text-sm">{employee.name}</div>
                                  <div className="text-xs text-gray-500">{employee.hireDate}</div>
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-3">
                              <span className="px-2 py-1 rounded-full text-xs bg-purple-100 text-purple-800">{employee.role}</span>
                            </td>
                            <td className="px-4 py-3 text-xs">
                              <div className="text-gray-600 flex items-center mb-1">
                                <Phone className="w-3 h-3 mr-1 flex-shrink-0" />
                                <span className="truncate">{employee.phone}</span>
                              </div>
                              <div className="text-gray-600 flex items-center">
                                <Mail className="w-3 h-3 mr-1 flex-shrink-0" />
                                <span className="truncate">{employee.email}</span>
                              </div>
                            </td>
                            <td className="px-4 py-3">
                              <div className="flex space-x-2">
                                <button onClick={() => { setEditingItem(employee); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="text-blue-600 hover:text-blue-900">
                                  <Edit2 className="w-4 h-4" />
                                </button>
                                <button onClick={() => deleteEmployee(employee.id)} className="text-red-600 hover:text-red-900">
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'reports' && (
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Reports & Analytics</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Sales Report</h3>
                  <div className="flex flex-wrap items-center gap-4 mb-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Report Type</label>
                      <select value={reportType} onChange={(e) => setReportType(e.target.value)} className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent">
                        <option value="daily">Daily Report</option>
                        <option value="monthly">Monthly Report</option>
                        <option value="yearly">Yearly Report</option>
                      </select>
                    </div>
                    
                    {reportType === 'daily' && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Select Date</label>
                        <input type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent" />
                      </div>
                    )}
                    
                    {reportType === 'monthly' && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Select Month</label>
                        <input type="month" value={selectedMonth} onChange={(e) => setSelectedMonth(e.target.value)} className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent" />
                      </div>
                    )}
                    
                    {reportType === 'yearly' && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Select Year</label>
                        <input type="number" value={selectedYear} onChange={(e) => setSelectedYear(e.target.value)} min="2000" max="2030" className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent" />
                      </div>
                    )}
                    
                    <div className="ml-auto">
                      <button onClick={downloadReport} className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                        <Download className="w-5 h-5" />
                        <span>Download</span>
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 border-l-4 border-blue-500">
                      <p className="text-sm font-medium text-blue-800 mb-1">Total Orders</p>
                      <p className="text-3xl font-bold text-blue-900">{getSalesData().count}</p>
                    </div>
                    <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4 border-l-4 border-green-500">
                      <p className="text-sm font-medium text-green-800 mb-1">Total Sales</p>
                      <p className="text-3xl font-bold text-green-900">${getSalesData().totalSales}</p>
                    </div>
                    <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4 border-l-4 border-purple-500">
                      <p className="text-sm font-medium text-purple-800 mb-1">Average Order</p>
                      <p className="text-3xl font-bold text-purple-900">${getSalesData().count > 0 ? Math.round(getSalesData().totalSales / getSalesData().count) : 0}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="px-6 py-4 bg-gray-50 border-b">
                    <h3 className="text-xl font-semibold text-gray-800">Order Details</h3>
                  </div>
                  <div className="overflow-auto max-h-96">
                    <table className="w-full">
                      <thead className="bg-gray-50 sticky top-0">
                        <tr>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Order ID</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Customer</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {getSalesData().orders.map(order => {
                          const customer = customers.find(c => c.orders.some(o => o.orderId === order.orderId));
                          return (
                            <tr key={order.orderId} className="hover:bg-gray-50">
                              <td className="px-4 py-3 text-sm font-medium text-gray-900">#{order.orderId}</td>
                              <td className="px-4 py-3 text-sm text-gray-900">{customer?.firstName} {customer?.lastName}</td>
                              <td className="px-4 py-3 text-sm text-gray-600">{order.orderDate}</td>
                              <td className="px-4 py-3 text-sm font-semibold text-green-600">${extractPrice(order.cakeSize)}</td>
                              <td className="px-4 py-3">
                                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${order.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' : order.status === 'In Progress' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}`}>{order.status}</span>
                              </td>
                            </tr>
                          );
                        })}
                        {getSalesData().orders.length === 0 && (
                          <tr>
                            <td colSpan="5" className="px-4 py-8 text-center text-gray-500">No orders found for the selected period</td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              <div>
                <div className="bg-white rounded-lg shadow-md p-6 h-full">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Available Reports</h3>
                  <div className="space-y-3">
                    <div className="p-4 border-2 border-pink-200 rounded-lg hover:border-pink-400 transition-colors cursor-pointer bg-gradient-to-r from-pink-50 to-pink-100">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-gray-800 flex items-center">
                          <BarChart3 className="w-5 h-5 mr-2 text-pink-600" />
                          Sales Summary Report
                        </h4>
                        <Download className="w-4 h-4 text-pink-600" />
                      </div>
                      <p className="text-sm text-gray-600">Complete sales analysis with trends and comparisons</p>
                      <p className="text-xs text-gray-500 mt-2">Last generated: Today</p>
                    </div>

                    <div className="p-4 border-2 border-blue-200 rounded-lg hover:border-blue-400 transition-colors cursor-pointer bg-gradient-to-r from-blue-50 to-blue-100">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-gray-800 flex items-center">
                          <Users className="w-5 h-5 mr-2 text-blue-600" />
                          Customer Activity Report
                        </h4>
                        <Download className="w-4 h-4 text-blue-600" />
                      </div>
                      <p className="text-sm text-gray-600">Customer orders, preferences, and loyalty metrics</p>
                      <p className="text-xs text-gray-500 mt-2">Last generated: 2 days ago</p>
                    </div>

                    <div className="p-4 border-2 border-purple-200 rounded-lg hover:border-purple-400 transition-colors cursor-pointer bg-gradient-to-r from-purple-50 to-purple-100">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-gray-800 flex items-center">
                          <Cake className="w-5 h-5 mr-2 text-purple-600" />
                          Product Performance Report
                        </h4>
                        <Download className="w-4 h-4 text-purple-600" />
                      </div>
                      <p className="text-sm text-gray-600">Best-selling cakes, flavors, and size preferences</p>
                      <p className="text-xs text-gray-500 mt-2">Last generated: 1 week ago</p>
                    </div>

                    <div className="p-4 border-2 border-green-200 rounded-lg hover:border-green-400 transition-colors cursor-pointer bg-gradient-to-r from-green-50 to-green-100">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-gray-800 flex items-center">
                          <UserCircle className="w-5 h-5 mr-2 text-green-600" />
                          Employee Performance Report
                        </h4>
                        <Download className="w-4 h-4 text-green-600" />
                      </div>
                      <p className="text-sm text-gray-600">Decorator productivity and order completion rates</p>
                      <p className="text-xs text-gray-500 mt-2">Last generated: 3 days ago</p>
                    </div>

                    <div className="p-4 border-2 border-orange-200 rounded-lg hover:border-orange-400 transition-colors cursor-pointer bg-gradient-to-r from-orange-50 to-orange-100">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-gray-800 flex items-center">
                          <Calendar className="w-5 h-5 mr-2 text-orange-600" />
                          Monthly Financial Report
                        </h4>
                        <Download className="w-4 h-4 text-orange-600" />
                      </div>
                      <p className="text-sm text-gray-600">Revenue, expenses, and profit margins analysis</p>
                      <p className="text-xs text-gray-500 mt-2">Last generated: Last month</p>
                    </div>

                    <div className="p-4 border-2 border-red-200 rounded-lg hover:border-red-400 transition-colors cursor-pointer bg-gradient-to-r from-red-50 to-red-100">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-gray-800 flex items-center">
                          <ShoppingCart className="w-5 h-5 mr-2 text-red-600" />
                          Order Status Report
                        </h4>
                        <Download className="w-4 h-4 text-red-600" />
                      </div>
                      <p className="text-sm text-gray-600">Pending, in-progress, and completed orders overview</p>
                      <p className="text-xs text-gray-500 mt-2">Last generated: Today</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </main>

      {showModal && modalType === 'editCustomer' && (
        <div className="hidden"></div>
      )}
    </div>
  );
};

export default EmilyBakesSystem;