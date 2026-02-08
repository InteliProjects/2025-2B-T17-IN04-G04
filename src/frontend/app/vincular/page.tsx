'use client';

import { useState, useEffect, useCallback } from 'react';
import { Sidebar, ConfirmationModal } from '../components';

// Types para conflitos (espelhando o backend)
interface ConflictCheckResult {
  hasConflict: boolean;
  conflictType?: 'device' | 'signature' | 'both';
  existingDevice?: {
    id: string;
    signature: string;
    registeredAt: string;
  };
  existingSignature?: {
    id: string;
    signature: string;
    registeredAt: string;
  };
  message?: string;
}

// Icons
const SearchIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="11" cy="11" r="7" stroke="#697077" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M21 21L16.65 16.65" stroke="#697077" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const LinkIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const UnlinkIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M18.84 12.25l1.72-1.71a5 5 0 0 0-7.07-7.07l-1.72 1.71" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M5.16 11.75l-1.72 1.71a5 5 0 0 0 7.07 7.07l1.72-1.71" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <line x1="2" y1="2" x2="22" y2="22" stroke="currentColor" strokeWidth="2"/>
  </svg>
);

const EditIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const TrashIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <polyline points="3,6 5,6 21,6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <line x1="10" y1="11" x2="10" y2="17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <line x1="14" y1="11" x2="14" y2="17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ListIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="8" y1="6" x2="21" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <line x1="8" y1="12" x2="21" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <line x1="8" y1="18" x2="21" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="4" cy="6" r="1" fill="currentColor"/>
    <circle cx="4" cy="12" r="1" fill="currentColor"/>
    <circle cx="4" cy="18" r="1" fill="currentColor"/>
  </svg>
);

interface Sensor {
  id: string;
  lastReading?: number;
  lastUpdate?: string;
  isLinked: boolean;
  linkedTo?: string;
}

interface LinkedDevice {
  id: string;
  signature: string;
  registeredAt: string;
  updatedAt: string;
}

export default function VincularPage() {
  // Estados do formulário
  const [sensorId, setSensorId] = useState('');
  const [transformerSignature, setTransformerSignature] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Estados da listagem
  const [pendingSensors, setPendingSensors] = useState<Sensor[]>([]);
  const [linkedDevices, setLinkedDevices] = useState<LinkedDevice[]>([]);
  const [showLinkedList, setShowLinkedList] = useState(false);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  // Estado para edição
  const [editingDevice, setEditingDevice] = useState<LinkedDevice | null>(null);

  // Estados do modal de confirmação
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [conflictData, setConflictData] = useState<ConflictCheckResult | null>(null);
  const [pendingSubmitData, setPendingSubmitData] = useState<{ id: string; signature: string } | null>(null);

  // Buscar dados iniciais
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      
      // Buscar sensores
      const sensorsResponse = await fetch('/api/sensors');
      if (sensorsResponse.ok) {
        const sensorsData = await sensorsResponse.json();
        setPendingSensors(sensorsData.pending || []);
      }

      // Buscar dispositivos vinculados
      const linksResponse = await fetch('/api/transformers/link');
      if (linksResponse.ok) {
        const linksData = await linksResponse.json();
        setLinkedDevices(linksData.links || []);
      }
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Verifica conflitos antes de submeter o formulário
   */
  const checkForConflicts = useCallback(async (id: string, signature: string): Promise<ConflictCheckResult | null> => {
    try {
      const response = await fetch('/api/transformers/link/check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, signature }),
      });

      if (response.ok) {
        const data = await response.json();
        return data.data as ConflictCheckResult;
      }
      return null;
    } catch (error) {
      console.error('Erro ao verificar conflitos:', error);
      return null;
    }
  }, []);

  /**
   * Executa o cadastro/atualização do vínculo
   */
  const executeSubmit = useCallback(async (id: string, signature: string, forceUpdate: boolean = false) => {
    setIsSubmitting(true);
    setMessage(null);

    try {
      const response = await fetch('/api/transformers/link', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, signature, forceUpdate }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setMessage({ 
          type: 'success', 
          text: data.data?.isUpdate 
            ? 'Vínculo atualizado com sucesso!' 
            : 'Dispositivo vinculado com sucesso!' 
        });
        setSensorId('');
        setTransformerSignature('');
        setEditingDevice(null);
        setPendingSubmitData(null);
        setConflictData(null);
        fetchData(); // Recarregar dados
      } else if (response.status === 409) {
        // Conflito detectado - mostrar modal
        setConflictData(data.data as ConflictCheckResult);
        setPendingSubmitData({ id, signature });
        setShowConfirmModal(true);
      } else {
        setMessage({ type: 'error', text: data.error || 'Erro ao vincular dispositivo' });
      }
    } catch (error) {
      console.error('Erro ao vincular:', error);
      setMessage({ type: 'error', text: 'Erro de conexão. Tente novamente.' });
    } finally {
      setIsSubmitting(false);
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const trimmedId = sensorId.trim();
    const trimmedSignature = transformerSignature.trim();

    if (!trimmedId || !trimmedSignature) {
      setMessage({ type: 'error', text: 'Preencha todos os campos' });
      return;
    }

    // Se está editando, verificar conflitos
    if (!editingDevice) {
      const conflicts = await checkForConflicts(trimmedId, trimmedSignature);
      
      if (conflicts?.hasConflict) {
        setConflictData(conflicts);
        setPendingSubmitData({ id: trimmedId, signature: trimmedSignature });
        setShowConfirmModal(true);
        return;
      }
    }

    // Executar sem forçar (primeira tentativa)
    await executeSubmit(trimmedId, trimmedSignature, !!editingDevice);
  };

  /**
   * Handler para confirmação do modal
   */
  const handleConfirmUpdate = async () => {
    if (pendingSubmitData) {
      setShowConfirmModal(false);
      await executeSubmit(pendingSubmitData.id, pendingSubmitData.signature, true);
    }
  };

  /**
   * Handler para cancelamento do modal
   */
  const handleCancelUpdate = () => {
    setShowConfirmModal(false);
    setPendingSubmitData(null);
    setConflictData(null);
  };

  /**
   * Gera mensagem descritiva para o modal de conflito
   */
  const getConflictModalMessage = (): React.ReactNode => {
    if (!conflictData) return '';

    const parts: React.ReactNode[] = [];

    if (conflictData.existingDevice) {
      parts.push(
        <p key="device" className="mb-2">
          <strong>Dispositivo existente:</strong> O dispositivo <code className="bg-gray-100 px-1 rounded">{conflictData.existingDevice.id}</code> já está vinculado ao transformador <code className="bg-gray-100 px-1 rounded">{conflictData.existingDevice.signature}</code>.
        </p>
      );
    }

    if (conflictData.existingSignature) {
      parts.push(
        <p key="signature" className="mb-2">
          <strong>Transformador existente:</strong> O transformador com esta assinatura já está vinculado ao dispositivo <code className="bg-gray-100 px-1 rounded">{conflictData.existingSignature.id}</code>.
        </p>
      );
    }

    parts.push(
      <p key="question" className="mt-4 font-medium">
        Deseja sobrescrever o vínculo existente?
      </p>
    );

    return <div className="text-left">{parts}</div>;
  };

  const handleUnlink = async (id: string) => {
    if (!confirm('Tem certeza que deseja desvincular este dispositivo?')) {
      return;
    }

    try {
      const response = await fetch(`/api/transformers/link?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setMessage({ type: 'success', text: 'Dispositivo desvinculado com sucesso!' });
        fetchData();
      } else {
        setMessage({ type: 'error', text: data.error || 'Erro ao desvincular' });
      }
    } catch (error) {
      console.error('Erro ao desvincular:', error);
      setMessage({ type: 'error', text: 'Erro de conexão. Tente novamente.' });
    }
  };

  const handleEdit = (device: LinkedDevice) => {
    setEditingDevice(device);
    setSensorId(device.id);
    setTransformerSignature(device.signature);
    setShowLinkedList(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectPendingSensor = (sensor: Sensor) => {
    setSensorId(sensor.id);
  };

  const filteredPendingSensors = pendingSensors.filter(
    sensor => sensor.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredLinkedDevices = linkedDevices.filter(
    device => 
      device.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      device.signature.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#fff8eb]">
      <Sidebar />
      <main className="ml-[120px] lg:ml-[130px] min-h-screen p-4 lg:p-6">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="text-[#ff6200]">
              <LinkIcon />
            </div>
            <h1 className="text-[28px] lg:text-[32px] font-bold text-[#424242]">
              Vincular Dispositivos
            </h1>
          </div>
          <p className="text-[#697077] text-[16px]">
            Associe sensores aos transformadores cadastrados
          </p>
        </div>

        {/* Modal de Confirmação para Conflitos */}
        <ConfirmationModal
          isOpen={showConfirmModal}
          title="Conflito Detectado"
          message={getConflictModalMessage()}
          confirmText="Sobrescrever"
          cancelText="Cancelar"
          onConfirm={handleConfirmUpdate}
          onCancel={handleCancelUpdate}
          isLoading={isSubmitting}
          variant="warning"
        />

        {/* Conteúdo principal - formulário horizontal e grid */}
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="w-full max-w-4xl bg-white rounded-[20px] p-10 lg:p-12 shadow-sm flex flex-col gap-8">
            <div className="bg-[#ff6200] rounded-[30px] px-10 py-6 mb-4 flex flex-col items-center justify-center">
              <h1 className="text-[28px] lg:text-[36px] font-medium text-[#fff8eb] text-center">
                {editingDevice ? 'Editar vínculo' : 'Vincule um novo dispositivo'}
              </h1>
              <p className="text-[18px] lg:text-[22px] text-[#fff8eb] mt-2 text-center">
                Insira o ID do dispositivo e a assinatura do transformador
              </p>
            </div>
            {message && (
              <div className={`mx-2 mb-4 p-4 rounded-[10px] text-center ${
                message.type === 'success' 
                  ? 'bg-green-100 text-green-700 border border-green-200' 
                  : 'bg-red-100 text-red-700 border border-red-200'
              }`}>
                {message.text}
              </div>
            )}
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end px-2">
              <div>
                <label className="block text-[18px] lg:text-[22px] font-bold text-[#697077] mb-2">
                  ID do dispositivo IoT
                </label>
                <input
                  type="text"
                  value={sensorId}
                  onChange={(e) => setSensorId(e.target.value)}
                  placeholder="Digite aqui..."
                  disabled={!!editingDevice}
                  className={`w-full h-14 lg:h-16 px-6 bg-[#fff8eb] rounded-[10px] text-[16px] lg:text-[18px] text-[#697077] placeholder:text-[#697077]/60 focus:outline-none focus:ring-2 focus:ring-[#ff6200]/30 transition-all ${editingDevice ? 'opacity-60 cursor-not-allowed' : ''}`}
                />
              </div>
              <div>
                <label className="block text-[18px] lg:text-[22px] font-bold text-[#697077] mb-2">
                  Assinatura do Transformador
                </label>
                <input
                  type="text"
                  value={transformerSignature}
                  onChange={(e) => setTransformerSignature(e.target.value)}
                  placeholder="Digite aqui..."
                  className="w-full h-14 lg:h-16 px-6 bg-[#fff8eb] rounded-[10px] text-[16px] lg:text-[18px] text-[#697077] placeholder:text-[#697077]/60 focus:outline-none focus:ring-2 focus:ring-[#ff6200]/30 transition-all"
                />
              </div>
              <div className="md:col-span-2 flex flex-row gap-4 pt-2 justify-end">
                {editingDevice && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingDevice(null);
                      setSensorId('');
                      setTransformerSignature('');
                    }}
                    className="h-12 lg:h-14 px-8 bg-gray-200 text-gray-600 rounded-[20px] text-[18px] lg:text-[22px] font-semibold hover:bg-gray-300 transition-colors"
                  >
                    Cancelar
                  </button>
                )}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="h-12 lg:h-14 px-10 bg-[#ff6200] text-[#fff8eb] rounded-[20px] text-[18px] lg:text-[22px] font-semibold hover:bg-[#e55800] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <span className="animate-pulse">Processando...</span>
                  ) : (
                    <>
                      <LinkIcon />
                      {editingDevice ? 'Atualizar' : 'Cadastrar'}
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
