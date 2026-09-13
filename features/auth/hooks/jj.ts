import { useState, useEffect } from "react";

import axiosInstance from "@/lib/utils/axios";

const useApi = (url, options = {}) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axiosInstance.get(url, options);
        setData(response.data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [url, options]);
  return { data, loading, error };
};

export default useApi;


// pages/index.js
import useApi from '../useApi';
const HomePage = () => {
  const { data, loading, error } = useApi('/endpoint');
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;
  return (
    <div>
      <h1>Data from API:</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
};
export default HomePage;


// src/app/products/page.jsx
import api from '@/lib/axios';
import { cookies } from 'next/headers';

// Server Component
export default async function ProductsPage() {
  let products = [];

  try {
    // Access cookies securely on the server
    const cookieStore = await cookies();
    const token = cookieStore.get('auth_token')?.value;

    const response = await api.get('/products', {
      headers: {
        // Manually pass authorization if required on the server
        Authorization: token ? `Bearer ${token}` : '', 
      },
    });
    products = response.data;
  } catch (error) {
    console.error('Failed to fetch products:', error.response?.data || error.message);
  }

  return (
    <main>
      <h1>Products</h1>
      <ul>
        {products.map((product) => (
          <li key={product.id}>{product.name}</li>
        ))}
      </ul>
    </main>
  );
}


// src/app/dashboard/page.jsx
'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/axios';

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/user-profile')
      .then((res) => setData(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;

  return <div>Welcome, {data?.name}!</div>;
}
