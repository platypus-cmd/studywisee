import { BrainCircuitIcon, FirebaseIcon } from "@/components/icons";
import { Cloud, Database, FileCode2 } from "lucide-react";

const IconWrapper = ({ children, className, animationDelay }: { children: React.ReactNode; className?: string, animationDelay: string }) => (
    <div 
        className={`absolute rounded-full bg-primary/5 border border-primary/20 backdrop-blur-md p-3 shadow-lg shadow-primary/10 animate-float ${className}`}
        style={{ animationDelay }}
    >
        {children}
    </div>
);

export function ArchitecturalBackground() {
    return (
        <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
            <div className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-accent/10 rounded-full filter blur-3xl animate-gradient-fade" style={{ animationDelay: '0s' }} />
            <div className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-primary/10 rounded-full filter blur-3xl animate-gradient-fade" style={{ animationDelay: '4s' }} />

            <IconWrapper className="top-[10%] left-[5%]" animationDelay="0s">
                <FileCode2 className="w-8 h-8 text-accent"/>
            </IconWrapper>
            
            <IconWrapper className="top-[20%] right-[10%]" animationDelay="-2s">
                <Cloud className="w-10 h-10 text-accent"/>
            </IconWrapper>

            <IconWrapper className="bottom-[15%] left-[20%]" animationDelay="-1s">
                <FirebaseIcon className="w-8 h-8 text-orange-400"/>
            </IconWrapper>

            <IconWrapper className="bottom-[40%] right-[5%]" animationDelay="-5s">
                <Database className="w-9 h-9 text-accent"/>
            </IconWrapper>

            <IconWrapper className="top-[50%] left-[45%]" animationDelay="-3s">
                <BrainCircuitIcon className="w-12 h-12 text-primary"/>
            </IconWrapper>

            <IconWrapper className="bottom-[5%] right-[30%]" animationDelay="-4s">
                <BrainCircuitIcon className="w-7 h-7 text-primary"/>
            </IconWrapper>
        </div>
    )
}
