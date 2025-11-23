import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, CreditCard, DollarSign, CheckCircle } from "lucide-react";
import { Logo } from "@/components/Logo";
import { useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { toast } from "sonner";

const UserPayment = () => {
  const navigate = useNavigate();
  const { requestId } = useParams();
  const [request, setRequest] = useState<any>(null);
  const [paymentMethod, setPaymentMethod] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    if (requestId) {
      const requestData = localStorage.getItem(`request_${requestId}`);
      if (requestData) {
        const req = JSON.parse(requestData);
        if (req.status === 'completed' && req.amount) {
          setRequest(req);
        } else {
          toast.error("Request not completed or amount not set");
          navigate("/user/dashboard");
        }
      }
    }
  }, [requestId, navigate]);

  const handlePayment = () => {
    if (!paymentMethod || !cardNumber) {
      toast.error("Please fill in all payment details");
      return;
    }

    setProcessing(true);
    setTimeout(() => {
      const updatedRequest = { ...request, paid: true, paidAt: new Date().toISOString() };
      localStorage.setItem(`request_${request.id}`, JSON.stringify(updatedRequest));
      localStorage.setItem('paymentCompleted', 'true');
      
      toast.success("Payment successful!");
      navigate("/live-chat");
    }, 2000);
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

  if (!request) return null;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border p-4 flex items-center justify-between">
        <Logo />
        <Button variant="outline" onClick={() => navigate("/user/dashboard")}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Dashboard
        </Button>
      </header>

      <div className="container mx-auto p-6 max-w-3xl">
        <div className="text-center mb-8">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <h1 className="text-4xl font-bold mb-2">Service Completed!</h1>
          <p className="text-xl text-muted-foreground">Please proceed with payment</p>
        </div>

        <div className="grid gap-6">
          <div className="p-6 rounded-xl border border-border bg-card">
            <h2 className="text-xl font-semibold mb-4">Service Summary</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Service Type:</span>
                <span className="font-semibold">{getServiceName(request.serviceType)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Description:</span>
                <span className="font-semibold">{request.description}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Mechanic:</span>
                <span className="font-semibold">{request.mechanic?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Location:</span>
                <span className="font-semibold text-sm">{request.location}</span>
              </div>
              <div className="border-t border-border pt-3 mt-3">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold">Total Amount:</span>
                  <span className="text-3xl font-bold text-primary">₹{request.amount.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-xl border-2 border-primary/20 bg-card">
            <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <CreditCard className="h-5 w-5" />
              Payment Details
            </h2>

            <div className="space-y-4">
              <div>
                <Label htmlFor="paymentMethod">Payment Method</Label>
                <Select value={paymentMethod} onValueChange={setPaymentMethod}>
                  <SelectTrigger className="h-12 mt-2">
                    <SelectValue placeholder="Select payment method" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="credit">Credit Card</SelectItem>
                    <SelectItem value="debit">Debit Card</SelectItem>
                    <SelectItem value="paypal">PayPal</SelectItem>
                    <SelectItem value="gpay">Google Pay</SelectItem>
                    <SelectItem value="applepay">Apple Pay</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="cardNumber">Card Number</Label>
                <Input
                  id="cardNumber"
                  placeholder="1234 5678 9012 3456"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  className="h-12 mt-2"
                  maxLength={19}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="expiry">Expiry Date</Label>
                  <Input
                    id="expiry"
                    placeholder="MM/YY"
                    className="h-12 mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="cvv">CVV</Label>
                  <Input
                    id="cvv"
                    placeholder="123"
                    type="password"
                    maxLength={3}
                    className="h-12 mt-2"
                  />
                </div>
              </div>

              <Button 
                className="w-full h-14 text-lg shadow-glow-primary mt-6" 
                onClick={handlePayment}
                disabled={processing}
              >
                {processing ? (
                  "Processing..."
                ) : (
                  <>
                    Pay ₹{request.amount.toFixed(2)}
                  </>
                )}
              </Button>
            </div>
          </div>

          <div className="p-4 rounded-lg border border-border bg-card/50 text-center text-sm text-muted-foreground">
            <p>🔒 Your payment information is secure and encrypted</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserPayment;
