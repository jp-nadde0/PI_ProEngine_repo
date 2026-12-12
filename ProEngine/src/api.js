import axios from 'axios';

// Defina o endereço da sua API aqui (confirme se a porta do Spring Boot é 8080)
const API_URL = 'http://3.223.22.37:8080';

export const getUsuarios = async () => {
  const response = await axios.get(`${API_URL}/usuarios`);
  return response.data;
};

export const getMotores = async () => {
  const response = await axios.get(`${API_URL}/motores`);
  return response.data;
};

// Aqui usamos a nova rota "/inspecoes" que criámos anteriormente
export const getMedicoes = async () => {
  const response = await axios.get(`${API_URL}/inspecoes`);
  return response.data;
};

export const criarMotor = async (novoMotor) => {
  const response = await axios.post(`${API_URL}/motores`, novoMotor);
  return response.data;
};