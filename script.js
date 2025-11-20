// 1. DATOS (Aquí puedes agregar más negocios)
const listings = [
    {
        id: 1,
        name: "Ferretería El Martillo",
        type: "business",
        category: "Construcción",
        description: "Todo lo que necesitas para tu hogar y obra. Herramientas de primera calidad.",
        address: "Av. Casey 550, Venado Tuerto",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1581783898377-1c85bf937427?auto=format&fit=crop&q=80&w=400"
    },
    {
        id: 2,
        name: "Dra. Ana Martínez",
        type: "professional",
        category: "Salud",
        description: "Odontología general y ortodoncia. Atención a niños y adultos.",
        address: "San Martín 1200, Venado Tuerto",
        rating: 5.0,
        image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400"
    },
    {
        id: 3,
        name: "Tech Solutions VT",
        type: "business",
        category: "Tecnología",
        description: "Reparación de PC, venta de insumos y servicio técnico especializado.",
        address: "Belgrano 432, Venado Tuerto",
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1597872250977-0c0d38ae8bd5?auto=format&fit=crop&q=80&w=400"
    },
    {
        id: 4,
        name: "Arq. Roberto Gómez",
        type: "professional",
        category: "Arquitectura",
        description: "Diseño de planos, dirección de obra y remodelaciones.",
        address: "Mitre 880, Venado Tuerto",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=400"
    },
    {
        id: 5,
        name: "Panadería La Espiga",
        type: "business",
        category: "Gastronomía",
        description: "Las mejores facturas y pan casero de la ciudad. Abierto desde 1990.",
        address: "Chacabuco 120, Venado Tuerto",
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=400"
    },
    {
        id: 6,
        name: "Electricista Jorge",
        type: "professional",
        category: "Oficios",
        description: "Instalaciones eléctricas domiciliarias e industriales. Urgencias 24hs.",
        address: "A domicilio",
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=400"
    }
];

// 2. ESTADO
let currentType = 'all';
let currentCategory = 'Todas';
let currentSearch = '';

// 3. FUNCIONES DE NAVEGACIÓN
function switchView(viewName) {
    const homeView = document.getElementById('home-view');
    const directoryView = document.getElementById('directory-view');
    
    // Scroll al tope
    window.scrollTo(0, 0);

    if (viewName === 'home') {
        homeView.classList.remove('hidden-section');
        directoryView.classList.add('hidden-section');
    } else {
        homeView.classList.add('hidden-section');
        directoryView.classList.remove('hidden-section');
        renderListings(); // Asegurar que se renderice al entrar
    }
}

function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    menu.classList.toggle('hidden');
}

function filterByCategory(cat) {
    const select = document.getElementById('category-select');
    
    // Lógica para sincronizar el select si se hace click en una tarjeta de categoría
    if (cat === 'Comercios' || cat === 'Profesionales') {
        select.value = 'Todas';
    } else {
        select.value = cat;
    }

    if(cat === 'Comercios') setType('business');
    else if(cat === 'Profesionales') setType('professional');
    else {
        setType('all');
        currentCategory = 'Todas'; 
    }
    switchView('directory');
}

// 4. LÓGICA DEL MODAL (VENTANA EMERGENTE)
function openModal(preselectedType = 'business') {
    const modal = document.getElementById('register-modal');
    const typeSelect = document.getElementById('modal-type-select');
    typeSelect.value = preselectedType;
    modal.classList.remove('hidden-section');
}

function closeModal() {
    document.getElementById('register-modal').classList.add('hidden-section');
}

function handleFormSubmit(e) {
    e.preventDefault();
    // Reemplazar con lógica de envío real (ej. a un servidor o Firebase)
    // Usamos alert() temporalmente aquí porque no hay Firebase implementado en esta versión.
    alert('¡Solicitud enviada! Nos pondremos en contacto.');
    closeModal();
    e.target.reset();
}

// 5. LÓGICA DE FILTRADO Y RENDERIZADO
function setType(type) {
    currentType = type;
    
    // Lógica para actualizar los botones de filtro visualmente
    const btns = {
        'all': document.getElementById('btn-all'),
        'professional': document.getElementById('btn-pro'),
        'business': document.getElementById('btn-bus')
    };

    // Resetear estilos de todos los botones
    Object.values(btns).forEach(btn => {
        btn.className = "flex-1 rounded-md text-sm font-medium transition-all text-gray-500 hover:text-gray-700 py-2";
    });

    // Asignar estilo activo al botón seleccionado
    const activeBtn = btns[type];
    const activeColor = type === 'business' ? 'text-blue-600' : (type === 'professional' ? 'text-indigo-600' : 'text-gray-800');
    activeBtn.className = `flex-1 rounded-md text-sm font-medium transition-all bg-white ${activeColor} shadow-sm py-2`;

    renderListings();
}

function renderListings() {
    const grid = document.getElementById('listings-grid');
    const noResults = document.getElementById('no-results');
    grid.innerHTML = ''; // Limpiar grid

    // Filtrar los datos
    const filtered = listings.filter(item => {
        const matchSearch = item.name.toLowerCase().includes(currentSearch.toLowerCase()) || 
                            item.description.toLowerCase().includes(currentSearch.toLowerCase());
        const matchCategory = currentCategory === 'Todas' || item.category === currentCategory;
        const matchType = currentType === 'all' || item.type === currentType;
        return matchSearch && matchCategory && matchType;
    });

    if (filtered.length === 0) {
        noResults.classList.remove('hidden-section');
    } else {
        noResults.classList.add('hidden-section');
        
        // Generar HTML para cada item encontrado
        filtered.forEach(item => {
            const card = document.createElement('div');
            card.className = 'listing-card bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 overflow-hidden flex flex-col h-full';
            
            const typeIcon = item.type === 'business' ? 'store' : 'briefcase';
            const typeLabel = item.type === 'business' ? 'Negocio' : 'Profesional';

            card.innerHTML = `
                <div class="relative h-48 overflow-hidden bg-gray-200">
                    <img src="${item.image}" alt="${item.name}" class="card-image w-full h-full object-cover transition-transform duration-500" onerror="this.src='https://placehold.co/600x400?text=Sin+Imagen'">
                    <div class="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-bold text-indigo-900 flex items-center gap-1 shadow-sm">
                        <i data-lucide="${typeIcon}" class="w-3 h-3"></i> ${typeLabel}
                    </div>
                    <div class="absolute bottom-3 left-3 bg-black/60 backdrop-blur-sm px-2 py-1 rounded text-xs text-white font-medium">
                        ${item.category}
                    </div>
                </div>
                <div class="p-5 flex-grow flex flex-col">
                    <div class="flex justify-between items-start mb-2">
                        <h3 class="text-xl font-bold text-gray-800 leading-tight">${item.name}</h3>
                        <div class="flex items-center gap-1 text-yellow-500 bg-yellow-50 px-1.5 py-0.5 rounded">
                            <i data-lucide="star" class="w-3 h-3 fill-current"></i>
                            <span class="text-sm font-bold">${item.rating}</span>
                        </div>
                    </div>
                    <p class="text-gray-600 text-sm mb-4 line-clamp-2 flex-grow">${item.description}</p>
                    <div class="space-y-2 mt-auto">
                        <div class="flex items-center gap-2 text-gray-500 text-sm">
                            <i data-lucide="map-pin" class="w-4 h-4 text-indigo-500 flex-shrink-0"></i>
                            <span class="truncate">${item.address}</span>
                        </div>
                        <div class="grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-gray-100">
                            <button class="flex items-center justify-center gap-2 bg-green-50 text-green-600 hover:bg-green-100 py-2 rounded-lg text-sm font-semibold transition-colors">
                                <i data-lucide="message-circle" class="w-4 h-4"></i> WhatsApp
                            </button>
                            <button class="flex items-center justify-center gap-2 bg-indigo-50 text-indigo-600 hover:bg-indigo-100 py-2 rounded-lg text-sm font-semibold transition-colors">
                                <i data-lucide="phone" class="w-4 h-4"></i> Llamar
                            </button>
                        </div>
                    </div>
                </div>
            `;
            grid.appendChild(card);
        });
        
        // Renderizar los nuevos iconos inyectados (necesario para Lucide)
        lucide.createIcons();
    }
}

// 6. INICIALIZACIÓN (Event Listeners)
document.addEventListener('DOMContentLoaded', () => {
    // Inicializar iconos estáticos al cargar la página
    lucide.createIcons();
    
    // Listener para el campo de búsqueda
    document.getElementById('search-input').addEventListener('input', (e) => {
        currentSearch = e.target.value;
        renderListings();
    });

    // Listener para el select de categoría
    document.getElementById('category-select').addEventListener('change', (e) => {
        currentCategory = e.target.value;
        renderListings();
    });

    // Render inicial de la lista
    renderListings();
});

