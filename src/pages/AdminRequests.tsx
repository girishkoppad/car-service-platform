import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CheckCircle, Clock, User, MapPin, Wrench } from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";

const AdminRequests = () => {
  const [requests, setRequests] = useState<any[]>([]);
  const [selectedRequest, setSelectedRequest] = useState<any>(null);
  const [amount, setAmount] = useState("");

  useEffect(() => {
    loadRequests();
    const interval = setInterval(loadRequests, 5000);
    return () => clearInterval(interval);
  }, []);

  const loadRequests = () => {
    const allRequests = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith('request_')) {
        const request = JSON.parse(localStorage.getItem(key) || '{}');
        allRequests.push(request);
      }
    }
    setRequests(allRequests.sort((a, b) => b.id - a.id));
  };

  const handleComplete = () => {
    if (!selectedRequest || !amount) {
      toast.error("Please enter amount");
      return;
    }

    const updatedRequest = {
      ...selectedRequest,
      status: 'completed',
      amount: parseFloat(amount),
      completedAt: new Date().toISOString()
    };

    localStorage.setItem(`request_${selectedRequest.id}`, JSON.stringify(updatedRequest));
    
    // Add to request history
    const history = JSON.parse(localStorage.getItem('requestHistory') || '[]');
    history.unshift({
      id: selectedRequest.id,
      serviceType: selectedRequest.serviceType,
      date: new Date().toLocaleDateString(),
      status: 'Completed',
      location: selectedRequest.location,
      amount: parseFloat(amount)
    });
    localStorage.setItem('requestHistory', JSON.stringify(history));

    toast.success("Request marked as completed!");
    setSelectedRequest(null);
    setAmount("");
    loadRequests();
  };

  const getServiceName = (serviceType: string) => {
    const names: any = {
      'towing': 'Emergency Towing',
      'tire': 'Flat Tire Assistance',
      'battery': 'Battery Jump Start',
      'fuel': 'Fuel Delivery',
      'lockout': 'Lockout Service',
      'repair': 'Minor Repairs'
    };
    return names[serviceType] || serviceType;
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Service Requests</h1>

      <div className="grid lg:grid-cols-2 gap-6">
        <div>
          <h2 className="text-xl font-semibold mb-4">Active Requests</h2>
          <div className="space-y-4">
            {requests.filter(r => r.status !== 'completed').map((request) => (
              <div
                key={request.id}
                className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  selectedRequest?.id === request.id
                    ? 'border-primary bg-primary/5'
                    : 'border-border bg-card hover:border-primary/50'
                }`}
                onClick={() => setSelectedRequest(request)}
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-semibold text-lg">{getServiceName(request.serviceType)}</h3>
                    <p className="text-sm text-muted-foreground">Request #{request.id}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    request.status === 'assigned' 
                      ? 'bg-primary/10 text-primary' 
                      : 'bg-yellow-500/10 text-yellow-500'
                  }`}>
                    {request.status === 'assigned' ? 'In Progress' : 'Pending'}
                  </span>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <span>{request.description}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span>{request.location}</span>
                  </div>
                  {request.mechanic && (
                    <div className="flex items-center gap-2">
                      <Wrench className="h-4 w-4 text-muted-foreground" />
                      <span>Assigned to: {request.mechanic.name}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {requests.filter(r => r.status !== 'completed').length === 0 && (
              <p className="text-muted-foreground text-center py-8">No active requests</p>
            )}
          </div>
        </div>

        <div>
          {selectedRequest ? (
            <div className="p-6 rounded-xl border-2 border-primary bg-card">
              <h2 className="text-xl font-semibold mb-4">Complete Request</h2>
              
              <div className="space-y-4 mb-6">
                <div>
                  <p className="text-sm text-muted-foreground">Service</p>
                  <p className="font-semibold">{getServiceName(selectedRequest.serviceType)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Description</p>
                  <p className="font-semibold">{selectedRequest.description}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="font-semibold">{selectedRequest.location}</p>
                </div>
                {selectedRequest.mechanic && (
                  <div>
                    <p className="text-sm text-muted-foreground">Mechanic</p>
                    <p className="font-semibold">{selectedRequest.mechanic.name}</p>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="amount">Service Amount (₹)</Label>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-muted-foreground text-lg">₹</span>
                    <Input
                      id="amount"
                      type="number"
                      placeholder="Enter amount"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="h-12"
                    />
                  </div>
                </div>

                <Button 
                  className="w-full h-12 shadow-glow-primary" 
                  onClick={handleComplete}
                >
                  <CheckCircle className="mr-2 h-5 w-5" />
                  Mark as Completed
                </Button>
              </div>
            </div>
          ) : (
            <div className="p-6 rounded-xl border border-border bg-card/50 text-center">
              <Clock className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">Select a request to complete</p>
            </div>
          )}

          <div className="mt-6 p-6 rounded-xl border border-border bg-card">
            <h3 className="font-semibold mb-4">Completed Today</h3>
            <div className="space-y-3">
              {requests.filter(r => r.status === 'completed').slice(0, 3).map((request) => (
                <div key={request.id} className="flex justify-between items-center p-3 rounded-lg bg-card/50 border border-border">
                  <div>
                    <p className="font-semibold text-sm">{getServiceName(request.serviceType)}</p>
                    <p className="text-xs text-muted-foreground">#{request.id}</p>
                  </div>
                  <span className="text-green-500 font-semibold">₹{request.amount}</span>
                </div>
              ))}
              {requests.filter(r => r.status === 'completed').length === 0 && (
                <p className="text-sm text-muted-foreground text-center">No completed requests</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminRequests;
