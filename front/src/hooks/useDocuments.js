import { useState, useCallback, useMemo } from 'react';
import { MOCK_DOCUMENTS } from '../services/mockData';
import { useToast } from '../contexts/ToastContext';

const STORAGE_KEY = 'gt_documents';

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function save(docs) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(docs));
}

export function useDocuments() {
  const { toast } = useToast();
  const [documents, setDocuments] = useState(() => load() ?? MOCK_DOCUMENTS);

  const persist = useCallback((docs) => {
    setDocuments(docs);
    save(docs);
  }, []);

  const addDocument = useCallback((doc) => {
    const next = [doc, ...documents];
    persist(next);
    toast.success('Documento gerado com sucesso!');
  }, [documents, persist, toast]);

  const deleteDocument = useCallback((id) => {
    const next = documents.filter(d => d.id !== id);
    persist(next);
    toast.success('Documento removido.');
  }, [documents, persist, toast]);

  const getDocument = useCallback((id) => {
    return documents.find(d => d.id === id) ?? null;
  }, [documents]);

  /* Derived: filter + sort */
  const filter = useCallback((query, typeFilter, sortBy) => {
    let result = [...documents];

    if (query.trim()) {
      const q = query.toLowerCase();
      result = result.filter(d => d.title.toLowerCase().includes(q));
    }

    if (typeFilter && typeFilter !== 'all') {
      result = result.filter(d => d.type === typeFilter);
    }

    if (sortBy === 'name') {
      result.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === 'type') {
      result.sort((a, b) => a.type.localeCompare(b.type));
    } else {
      result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    return result;
  }, [documents]);

  const stats = useMemo(() => {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    return {
      total: documents.length,
      thisMonth: documents.filter(d => new Date(d.createdAt) >= startOfMonth).length,
      completed: documents.filter(d => d.status === 'completed').length,
      failed: documents.filter(d => d.status === 'failed').length,
    };
  }, [documents]);

  return { documents, addDocument, deleteDocument, getDocument, filter, stats };
}
