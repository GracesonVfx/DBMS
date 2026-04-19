// client/src/services/api.js
const API_BASE = '/api';

class ApiService {
  constructor() {
    this.token = localStorage.getItem('auth_token');
  }

  setToken(token) {
    this.token = token;
    if (token) {
      localStorage.setItem('auth_token', token);
    } else {
      localStorage.removeItem('auth_token');
    }
  }

  async request(endpoint, options = {}) {
    const url = `${API_BASE}${endpoint}`;
    const headers = {
      ...(options.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
      ...(this.token ? { Authorization: `Bearer ${this.token}` } : {}),
      ...options.headers,
    };

    const config = {
      ...options,
      headers,
      body: options.body instanceof FormData ? options.body : options.body ? JSON.stringify(options.body) : undefined,
    };

    const response = await fetch(url, config);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'API request failed');
    }

    return data;
  }

  // Auth
  async register(userData) {
    const data = await this.request('/users/register', {
      method: 'POST',
      body: userData,
    });
    if (data.token) this.setToken(data.token);
    return data;
  }

  async login(credentials) {
    const data = await this.request('/users/login', {
      method: 'POST',
      body: credentials,
    });
    if (data.token) this.setToken(data.token);
    return data;
  }

  async getProfile() {
    return this.request('/users/profile');
  }

  async updateProfile(profileData) {
    return this.request('/users/profile', {
      method: 'PUT',
      body: profileData,
    });
  }

  async deleteAccount() {
    const data = await this.request('/users/profile', { method: 'DELETE' });
    this.setToken(null);
    return data;
  }

  // Artworks
  async uploadArtwork(formData) {
    return this.request('/artworks', {
      method: 'POST',
      body: formData, // FormData for file upload
    });
  }

  async getArtistArtworks(userId, page = 1) {
    return this.request(`/artworks/artist/${userId}?page=${page}`);
  }

  async getAllArtworks(params = {}) {
    const query = new URLSearchParams(params).toString();
    return this.request(`/artworks?${query}`);
  }

  async getArtwork(artworkId) {
    return this.request(`/artworks/${artworkId}`);
  }

  async updateArtwork(artworkId, data) {
    return this.request(`/artworks/${artworkId}`, {
      method: 'PUT',
      body: data,
    });
  }

  async deleteArtwork(artworkId) {
    return this.request(`/artworks/${artworkId}`, { method: 'DELETE' });
  }

  // Auctions
  async createAuction(auctionData) {
    return this.request('/auctions', {
      method: 'POST',
      body: auctionData,
    });
  }

  async getAuctions(params = {}) {
    const query = new URLSearchParams(params).toString();
    return this.request(`/auctions?${query}`);
  }

  async getAuction(auctionId) {
    return this.request(`/auctions/${auctionId}`);
  }

  async placeBid(auctionId, bidAmount) {
    return this.request(`/auctions/${auctionId}/bid`, {
      method: 'POST',
      body: { bidAmount },
    });
  }

  logout() {
    this.setToken(null);
  }
}

export const api = new ApiService();
export default api;