import { motion } from 'framer-motion';
import { Bell, Moon, Shield, Volume2 } from 'lucide-react';
import { useToast } from '../contexts/ToastContext';
import { useState } from 'react';

export default function Settings() {
    const { showToast } = useToast();

    // Mock settings state
    const [settings, setSettings] = useState({
        marketingEmails: true,
        pushNotifications: true,
        darkMode: false,
        soundEffects: true,
        twoFactor: false
    });

    const toggleSetting = (key) => {
        setSettings(prev => {
            const newState = { ...prev, [key]: !prev[key] };
            // Optional: simulate auto-save toast
            // showToast('Settings updated', 'success');
            return newState;
        });
    };

    const Toggle = ({ checked, onChange }) => (
        <button
            onClick={onChange}
            className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 ease-in-out ${checked ? 'bg-[#d4a574]' : 'bg-gray-300'}`}
        >
            <div className={`w-4 h-4 rounded-full bg-white shadow-md transform transition-transform duration-300 ease-in-out ${checked ? 'translate-x-6' : 'translate-x-0'}`} />
        </button>
    );

    const SettingItem = ({ icon: Icon, title, description, settingKey }) => (
        <div className="flex items-center justify-between py-4 border-b border-[#0D0D0D]/5 last:border-0">
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[#d4a574]/10 flex items-center justify-center text-[#d4a574]">
                    <Icon size={20} strokeWidth={1.5} />
                </div>
                <div>
                    <h4 className="font-['Montserrat'] font-bold text-[#0D0D0D] text-sm">{title}</h4>
                    <p className="text-[#0D0D0D]/50 text-xs">{description}</p>
                </div>
            </div>
            <Toggle checked={settings[settingKey]} onChange={() => toggleSetting(settingKey)} />
        </div>
    );

    return (
        <div className="min-h-screen pt-24 pb-12 px-6 flex items-center justify-center">
            <div className="w-full max-w-2xl">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="glass-panel rounded-2xl overflow-hidden"
                >
                    <div className="p-8 border-b border-[#0D0D0D]/5 bg-[#fcfcfb]">
                        <h2 className="font-serif text-2xl text-[#0D0D0D]">Settings & Preferences</h2>
                        <p className="text-[#0D0D0D]/50 text-sm mt-1">Manage how you experience UrbanPlot</p>
                    </div>

                    <div className="p-8 space-y-8">
                        {/* Section: Notifications */}
                        <div>
                            <h3 className="text-xs uppercase tracking-widest text-[#0D0D0D]/40 font-bold mb-4">Notifications</h3>
                            <SettingItem
                                icon={Bell}
                                title="Marketing Emails"
                                description="Receive updates about new luxury properties"
                                settingKey="marketingEmails"
                            />
                            <SettingItem
                                icon={Bell}
                                title="Push Notifications"
                                description="Get notified about price drops and messages"
                                settingKey="pushNotifications"
                            />
                        </div>

                        {/* Section: Appearance */}
                        <div>
                            <h3 className="text-xs uppercase tracking-widest text-[#0D0D0D]/40 font-bold mb-4">Appearance & Sound</h3>
                            <SettingItem
                                icon={Moon}
                                title="Dark Mode"
                                description="Switch to a darker theme for low-light environments"
                                settingKey="darkMode"
                            />
                            <SettingItem
                                icon={Volume2}
                                title="Sound Effects"
                                description="Play subtle sounds when interacting with UI"
                                settingKey="soundEffects"
                            />
                        </div>

                        {/* Section: Security */}
                        <div>
                            <h3 className="text-xs uppercase tracking-widest text-[#0D0D0D]/40 font-bold mb-4">Security</h3>
                            <SettingItem
                                icon={Shield}
                                title="Two-Factor Authentication"
                                description="Add an extra layer of security to your account"
                                settingKey="twoFactor"
                            />
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
