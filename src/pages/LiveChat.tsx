import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { X, Shield, User as UserIcon } from "lucide-react";
import { Logo } from "@/components/Logo";

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'admin';
  timestamp: Date;
  options?: string[];
}

type Step = 'intro' | 'service' | 'vehicle' | 'location' | 'confirm';

const LiveChat = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([]);
  const [step, setStep] = useState<Step>('intro');
  const [service, setService] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [location, setLocation] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const paymentCompleted = localStorage.getItem('paymentCompleted');
    const savedChatState = localStorage.getItem('liveChatState');
    
    if (paymentCompleted) {
      localStorage.removeItem('paymentCompleted');
      const thankYouMsg: Message = {
        id: Date.now().toString(),
        text: 'Thank you for using our service! 🎉\n\nYour payment has been processed successfully. We appreciate your trust in AutoAid.\n\nIs there anything else we can help you with today?',
        sender: 'admin',
        timestamp: new Date(),
        options: ['Towing Service', 'Fuel Delivery', 'Tire Change', 'Battery Jump Start', 'Emergency Repair']
      };
      setMessages([thankYouMsg]);
      localStorage.removeItem('liveChatState');
    } else if (savedChatState) {
      const chatState = JSON.parse(savedChatState);
      setMessages(chatState.messages);
      setStep(chatState.step);
      setService(chatState.service);
      setVehicle(chatState.vehicle);
      setLocation(chatState.location);
    } else {
      const welcomeMsg: Message = {
        id: Date.now().toString(),
        text: 'Welcome to AutoAid! 🚗\n\nWe provide 24/7 roadside assistance services. Whether you need a tow, fuel delivery, tire change, or emergency repairs, we\'re here to help!\n\nHow can we assist you today?',
        sender: 'admin',
        timestamp: new Date(),
        options: ['Towing Service', 'Fuel Delivery', 'Tire Change', 'Battery Jump Start', 'Emergency Repair']
      };
      setMessages([welcomeMsg]);
    }
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    if (messages.length > 0) {
      localStorage.setItem('liveChatState', JSON.stringify({
        messages,
        step,
        service,
        vehicle,
        location
      }));
    }
  }, [messages, step, service, vehicle, location]);

  const addMessage = (text: string, sender: 'user' | 'admin', options?: string[]) => {
    setMessages(prev => [...prev, {
      id: Date.now().toString(),
      text,
      sender,
      timestamp: new Date(),
      options
    }]);
  };

  const handleServiceSelect = (selectedService: string) => {
    setService(selectedService);
    addMessage(selectedService, 'user');
    
    const userId = localStorage.getItem('userId');
    if (!userId) {
      setTimeout(() => {
        addMessage('You need to login first to request a service. Redirecting to login page...', 'admin');
        localStorage.setItem('redirectAfterLogin', '/live-chat');
        setTimeout(() => navigate('/user/login'), 2000);
      }, 500);
      return;
    }
    
    setTimeout(() => {
      addMessage(
        'Great! What type of vehicle do you need assistance for?',
        'admin',
        ['Two Wheeler', 'Three Wheeler', 'Four Wheeler', 'Cranes', 'Truck', 'Tractor']
      );
      setStep('vehicle');
    }, 500);
  };

  const handleVehicleSelect = (selectedVehicle: string) => {
    setVehicle(selectedVehicle);
    addMessage(selectedVehicle, 'user');
    setTimeout(() => {
      addMessage('Fetching your current location...', 'admin');
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            const loc = `${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}`;
            setLocation(loc);
            setTimeout(() => {
              addMessage(
                `Location detected: ${loc}\n\nWould you like to place this request?`,
                'admin',
                ['Place Request', 'Cancel Request']
              );
              setStep('confirm');
            }, 1000);
          },
          () => {
            setLocation('Location not available');
            setTimeout(() => {
              addMessage(
                'Unable to fetch location. Using default location.\n\nWould you like to place this request?',
                'admin',
                ['Place Request', 'Cancel Request']
              );
              setStep('confirm');
            }, 1000);
          }
        );
      } else {
        setLocation('Location not available');
        setTimeout(() => {
          addMessage(
            'Geolocation not supported. Using default location.\n\nWould you like to place this request?',
            'admin',
            ['Place Request', 'Cancel Request']
          );
          setStep('confirm');
        }, 1000);
      }
    }, 500);
  };

  const handleConfirm = (action: string) => {
    addMessage(action, 'user');
    if (action === 'Place Request') {
      const userId = localStorage.getItem('userId');
      if (userId) {
        const requestId = Date.now();
        localStorage.setItem(`request_${requestId}`, JSON.stringify({
          id: requestId,
          userId,
          service,
          vehicleType: vehicle,
          location,
          status: 'pending',
          timestamp: new Date().toISOString()
        }));
        setTimeout(() => {
          const successMsg = `Request placed successfully! 🎉\n\nRequest ID: ${requestId}\nService: ${service}\nVehicle: ${vehicle}\n\nRedirecting to dashboard...`;
          addMessage(successMsg, 'admin');
          const updatedMessages = [...messages, {
            id: Date.now().toString(),
            text: successMsg,
            sender: 'admin' as const,
            timestamp: new Date()
          }];
          localStorage.setItem('liveChatState', JSON.stringify({
            messages: updatedMessages,
            step: 'confirm',
            service,
            vehicle,
            location
          }));
          setTimeout(() => navigate('/user/dashboard'), 2000);
        }, 500);
      } else {
        setTimeout(() => {
          addMessage('Please login to place a request. Redirecting to login page...', 'admin');
          localStorage.setItem('redirectAfterLogin', '/live-chat');
          setTimeout(() => navigate('/user/login'), 2000);
        }, 500);
      }
    } else {
      resetChat();
    }
  };

  const resetChat = () => {
    setStep('intro');
    setService('');
    setVehicle('');
    setLocation('');
    setTimeout(() => {
      addMessage(
        'Request cancelled. How else can we assist you today?',
        'admin',
        ['Towing Service', 'Fuel Delivery', 'Tire Change', 'Battery Jump Start', 'Emergency Repair']
      );
    }, 500);
  };

  const handleOptionClick = (option: string) => {
    if (step === 'intro') {
      handleServiceSelect(option);
    } else if (step === 'vehicle') {
      handleVehicleSelect(option);
    } else if (step === 'confirm') {
      handleConfirm(option);
    }
  };

  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-2xl h-[600px] flex flex-col">
        <div className="flex items-center justify-between p-4 border-b bg-primary text-white rounded-t-lg">
          <div className="flex items-center gap-3">
            <Logo />
            <div>
              <h2 className="font-bold">Live Chat Support</h2>
              <p className="text-xs opacity-90">Chat with admin in real-time</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={() => navigate('/')} className="text-white hover:bg-white/20">
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              {msg.sender === 'admin' && (
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                  <Shield className="h-4 w-4 text-white" />
                </div>
              )}
              <div className={`max-w-[70%] ${msg.sender === 'user' ? 'order-1' : ''}`}>
                <div className={`p-3 rounded-lg ${
                  msg.sender === 'user' 
                    ? 'bg-primary text-white rounded-br-none' 
                    : 'bg-white border shadow-sm rounded-bl-none'
                }`}>
                  <p className={`text-sm whitespace-pre-line ${msg.sender === 'admin' ? 'text-black' : ''}`}>{msg.text}</p>
                </div>
                {msg.options && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {msg.options.map((opt) => (
                      <Button
                        key={opt}
                        onClick={() => handleOptionClick(opt)}
                        size="sm"
                        variant="outline"
                        className="text-xs"
                      >
                        {opt}
                      </Button>
                    ))}
                  </div>
                )}
                <p className="text-xs text-gray-500 mt-1 px-1">{formatTime(msg.timestamp)}</p>
              </div>
              {msg.sender === 'user' && (
                <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center flex-shrink-0">
                  <UserIcon className="h-4 w-4 text-gray-600" />
                </div>
              )}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
      </div>
    </div>
  );
};

export default LiveChat;
