import api from './api';

const stockService = {
  getAllStocks: async () => {
    try {
      const response = await api.get('/stocks');
      return response;
    } catch (error) {
      console.error('Error fetching stocks:', error);
      throw error;
    }
  },
  
  getStockBySymbol: async (symbol) => {
    try {
      const response = await api.get(`/stocks/symbol/${symbol}`);
      return response;
    } catch (error) {
      console.error('Error fetching stock by symbol:', error);
      throw error;
    }
  },
  
  getStockById: async (id) => {
    try {
      const response = await api.get(`/stocks/${id}`);
      return response;
    } catch (error) {
      console.error('Error fetching stock by id:', error);
      throw error;
    }
  },
  
  getTrendingStocks: async () => {
    try {
      const response = await api.get('/stocks/trending');
      return response;
    } catch (error) {
      console.error('Error fetching trending stocks:', error);
      // Fallback to all stocks
      return stockService.getAllStocks();
    }
  },
  
  getMarketIndices: async () => {
    try {
      const response = await api.get('/stocks/indices');
      return response;
    } catch (error) {
      console.error('Error fetching market indices:', error);
      throw error;
    }
  },
  
  searchStocks: async (query) => {
    try {
      const response = await api.get(`/stocks/search?q=${query}`);
      return response;
    } catch (error) {
      console.error('Error searching stocks:', error);
      throw error;
    }
  }
};

export default stockService;