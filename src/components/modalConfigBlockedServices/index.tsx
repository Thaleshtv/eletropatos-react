import { TrashIcon } from '@heroicons/react/24/outline'
import { useState } from 'react'

interface ModalConfigBlockedServicesProps {
  blockedServices: string[]
  onAddBlockedService: (serviceNumber: string) => void
  onRemoveBlockedService: (serviceNumber: string) => void
  onClose: () => void
}

export function ModalConfigBlockedServices({
  blockedServices,
  onAddBlockedService,
  onRemoveBlockedService,
  onClose
}: ModalConfigBlockedServicesProps) {
  const [newServiceNumber, setNewServiceNumber] = useState('')

  const handleAddService = (e: React.FormEvent) => {
    e.preventDefault()
    if (newServiceNumber.trim()) {
      onAddBlockedService(newServiceNumber.trim())
      setNewServiceNumber('')
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-5xl p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Configuração de Atendimentos Bloqueados
        </h2>

        <div className="grid grid-cols-2 gap-6">
          {/* Lista de serviços bloqueados */}
          <div className="flex flex-col bg-gray-50 rounded-md p-4">
            <h3 className="text-lg font-semibold text-gray-700 mb-4">
              Atendimentos Bloqueados
            </h3>

            {blockedServices.length === 0 ? (
              <p className="text-gray-500">Nenhum atendimento bloqueado</p>
            ) : (
              <div className="max-h-[260px] overflow-y-auto border border-gray-200 rounded-md">
                <table className="min-w-full text-sm text-gray-700">
                  <thead className="bg-gray-100 sticky top-0 z-10">
                    <tr>
                      <th className="px-3 py-2 text-left">
                        Número do Atendimento
                      </th>
                      <th className="px-3 py-2 text-left">Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {blockedServices.map((serviceNumber, index) => (
                      <tr key={index} className="border-t border-gray-200">
                        <td className="px-3 py-2">{serviceNumber}</td>
                        <td className="px-3 py-2">
                          <button
                            onClick={() =>
                              onRemoveBlockedService(serviceNumber)
                            }
                            className="text-red-600 hover:text-red-800"
                          >
                            <TrashIcon className="h-5 w-5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Formulário de cadastro */}
          <div className="bg-gray-50 rounded-md p-4">
            <h3 className="text-lg font-semibold text-gray-700 mb-4">
              Adicionar atendimento bloqueado
            </h3>

            <form onSubmit={handleAddService} className="space-y-4">
              <div>
                <label
                  htmlFor="serviceNumber"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Número do atendimento
                </label>
                <input
                  type="number"
                  id="serviceNumber"
                  value={newServiceNumber}
                  onChange={(e) => setNewServiceNumber(e.target.value)}
                  className="w-full px-2 py-1.5 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full px-4 py-2 bg-gray-900 text-white rounded-md hover:bg-gray-800 transition text-sm"
              >
                Adicionar
              </button>
            </form>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  )
}
