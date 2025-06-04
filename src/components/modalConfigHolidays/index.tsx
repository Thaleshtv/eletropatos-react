import { useState } from 'react'
import { Holiday } from '../../types/servicesType'
import { TrashIcon } from '@heroicons/react/24/outline'

interface ModalConfigHolidaysProps {
  holidays: Holiday[]
  onAddHoliday: (holiday: Holiday) => void
  onRemoveHoliday: (holiday: Holiday) => void // Alterado para receber o objeto Holiday
  onClose: () => void
}

export function ModalConfigHolidays({
  holidays,
  onAddHoliday,
  onRemoveHoliday,
  onClose
}: ModalConfigHolidaysProps) {
  const [newHoliday, setNewHoliday] = useState<Holiday>({ nome: '', data: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (newHoliday.nome && newHoliday.data) {
      onAddHoliday(newHoliday)
      setNewHoliday({ nome: '', data: '' })
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setNewHoliday((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-5xl p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Configuração de Feriados
        </h2>

        <div className="grid grid-cols-2 gap-6">
          {/* Lista de feriados */}
          <div className="flex flex-col bg-gray-50 rounded-md p-4">
            <h3 className="text-lg font-semibold text-gray-700 mb-4">
              Feriados Cadastrados
            </h3>

            {holidays.length === 0 ? (
              <p className="text-gray-500">Nenhum feriado cadastrado</p>
            ) : (
              <div className="max-h-[260px] overflow-y-auto border border-gray-200 rounded-md">
                <table className="min-w-full text-sm text-gray-700">
                  <thead className="bg-gray-100 sticky top-0 z-10">
                    <tr>
                      <th className="px-3 py-2 text-left">Data</th>
                      <th className="px-3 py-2 text-left">Nome</th>
                      <th className="px-3 py-2 text-left">Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {holidays.map((holiday, index) => (
                      <tr key={index} className="border-t border-gray-200">
                        <td className="px-3 py-2">
                          {holiday.data.split('-').reverse().join('/')}
                        </td>
                        <td className="px-3 py-2">{holiday.nome}</td>
                        <td className="px-3 py-2">
                          <button
                            onClick={() => onRemoveHoliday(holiday)} // Passa o objeto holiday completo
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
          <div className=" bg-gray-50 rounded-md p-4">
            <h3 className="text-lg font-semibold text-gray-700 mb-4">
              Adicionar Feriado
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="nome"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Nome do Feriado
                </label>
                <input
                  type="text"
                  id="nome"
                  name="nome"
                  value={newHoliday.nome}
                  onChange={handleInputChange}
                  className="w-full px-2 py-1.5 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="data"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Data
                </label>
                <input
                  type="date"
                  id="data"
                  name="data"
                  value={newHoliday.data}
                  onChange={handleInputChange}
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
