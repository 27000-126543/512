import { useState } from 'react';
import { useNavigate, useLocation, Navigate } from 'react-router-dom';
import { Microscope, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useAuthStore } from '@/store/useAuthStore';
