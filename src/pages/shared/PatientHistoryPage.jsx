import { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ethioCareClient } from '@/api/ethioCareClient';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import PatientHistoryView from '@/pages/shared/PatientHistoryView';
import { Search, User, Phone, Hash, ChevronDown, ChevronUp, Users } from 'lucide-react';

/**
 * Shared Patient Medical History page accessible across hospital portals.
 * Clicking a patient expands their shared treatment history directly underneath their card.
 */
export default function PatientHistoryPage() {
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState(null);

  const { data: patients = [], isLoading } = useQuery({
    queryKey: ['patients'],
    queryFn: () => ethioCareClient.entities.Patient.list('-created_date', 500),
  });

  const searched = query.trim().length >= 2;
  const filtered = useMemo(() => {
    if (!searched) return patients.slice(0, 20);
    const q = query.toLowerCase().trim();
    return patients.filter((p) => (
      p.full_name?.toLowerCase().includes(q) ||
      p.phone?.toLowerCase().includes(q) ||
      p.patient_id?.toLowerCase().includes(q)
    ));
  }, [patients, query, searched]);

  const handleTogglePatient = (patientId) => {
    setSelectedId((prev) => (prev === patientId ? null : patientId));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Patient Medical History</h1>
        <p className="text-sm text-muted-foreground">
          Shared across all doctors and hospital portals — click any patient to view prior treatments and attending physicians.
        </p>
      </div>

      <div className="relative max-w-xl">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          className="pl-10 h-11 text-sm sm:text-base"
          placeholder="Search by patient name, phone, or ID..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSelectedId(null);
          }}
        />
      </div>

      <div className="space-y-2.5 max-w-4xl">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          {searched ? `Search Results (${filtered.length})` : `Recent Patients (${filtered.length})`}
        </p>

        {isLoading ? (
          <div className="bg-card border border-border rounded-xl p-6 text-center text-sm text-muted-foreground">
            Loading patients...
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-card border border-border rounded-xl p-6 text-center text-muted-foreground">
            <User className="w-8 h-8 mx-auto mb-2 opacity-30" />
            <p className="text-sm">{searched ? 'No patients found matching your search' : 'No patients registered yet'}</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((p) => {
              const isSelected = selectedId === p.id;
              return (
                <div
                  key={p.id}
                  className={`bg-card border rounded-xl transition-all ${
                    isSelected ? 'border-primary ring-1 ring-primary shadow-md' : 'border-border hover:shadow-sm'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleTogglePatient(p.id)}
                    className="w-full text-left p-4 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <User className="w-4 h-4 text-primary" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-sm truncate">{p.full_name}</p>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 mt-0.5">
                          {p.phone && (
                            <span className="text-xs text-muted-foreground flex items-center gap-1">
                              <Phone className="w-3 h-3" />{p.phone}
                            </span>
                          )}
                          {p.patient_id && (
                            <span className="text-xs text-muted-foreground flex items-center gap-1 font-mono">
                              <Hash className="w-3 h-3" />{p.patient_id}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {p.gender && (
                        <Badge variant="secondary" className="text-xs">
                          {p.gender}
                        </Badge>
                      )}
                      {isSelected ? (
                        <ChevronUp className="w-4 h-4 text-primary" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-muted-foreground" />
                      )}
                    </div>
                  </button>

                  {isSelected && (
                    <div className="border-t border-border/70 p-4 sm:p-5 space-y-4 bg-muted/10 rounded-b-xl">
                      <Card className="border-border/70">
                        <CardContent className="p-4">
                          <div className="flex flex-wrap items-center gap-2 mb-2.5">
                            <h2 className="text-base sm:text-lg font-bold">{p.full_name}</h2>
                            {p.gender && (
                              <Badge variant="secondary" className="text-xs">{p.gender}</Badge>
                            )}
                            {p.age && (
                              <Badge variant="secondary" className="text-xs">Age {p.age}</Badge>
                            )}
                            {p.patient_id && (
                              <Badge className="text-xs bg-primary/10 text-primary font-mono">{p.patient_id}</Badge>
                            )}
                            {p.phone && (
                              <Badge variant="outline" className="text-xs">{p.phone}</Badge>
                            )}
                          </div>

                          <div className="p-2.5 bg-primary/5 border border-primary/20 rounded-lg">
                            <p className="text-xs text-foreground/80 flex items-center gap-2">
                              <Users className="w-3.5 h-3.5 text-primary shrink-0" />
                              Shared medical record: all visits, diagnoses, labs, prescriptions, and previously attending physicians are visible across all doctors and portals.
                            </p>
                          </div>
                        </CardContent>
                      </Card>

                      <PatientHistoryView patientId={p.id} patientName={p.full_name} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
