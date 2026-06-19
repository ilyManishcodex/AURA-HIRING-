const candidates = [
    {
        id: "c1",
        name: "Elena Rodriguez",
        role: "Principal AI Engineer",
        company: "NeuroTech Startup",
        location: "San Francisco, CA",
        matchScore: 92, // Mock Hybrid Score
        vectorScore: 85,
        skills: ["PyTorch", "LLM Fine-tuning", "Distributed Systems", "Team Leadership"],
        biasStatus: "Anonymized & Audited",
        aiSummary: "Elena's startup experience heavily aligns with the required trait: 'Thrives in ambiguity'. Platform activity shows significant open-source contributions, indicating strong practical engineering skills. Behavioral signals from peer reviews confirm strong cross-functional leadership capabilities.",
        highlights: [
            { type: "positive", text: "High Trust Fit", icon: "shield-check" },
            { type: "positive", text: "Strong OSS Activity", icon: "code" }
        ],
        radarData: [85, 95, 90, 80, 85, 88],
        experience: [
            {
                role: "Principal AI Engineer",
                company: "NeuroTech Startup (Series B)",
                context: "Architected distributed training pipelines for 70B parameter models. Managed a cross-functional team of 8.",
                tag: "Hyper-growth Startup"
            }
        ],
        platform_activity: "Maintains 3 popular open-source PyTorch repositories on GitHub.",
        behavioral_signals: "Peer reviews highlight strong mentorship and 'leads by example in ambiguous situations'.",
        success_forecast: {
            success_probability_percent: 94.5,
            forecast_insight: "High Probability of Success. Profile matches the trajectory of our top 10% historic performers (fast promotion velocity, high retention).",
            risk_level: "Low"
        }
    },
    {
        id: "c2",
        name: "David Chen",
        role: "Lead Machine Learning Architect",
        company: "Global Cloud Services",
        location: "Seattle, WA",
        matchScore: 78, // Mock Hybrid Score
        vectorScore: 88,
        skills: ["TensorFlow", "AWS SageMaker", "Enterprise Architecture", "Kubernetes"],
        biasStatus: "Anonymized & Audited",
        aiSummary: "While highly technical, their enterprise background might pose a slight risk adjusting to the requested high-velocity agile environment. Lacks strong external signals or specific behavioral confirmations requested by the JD.",
        highlights: [
            { type: "warning", text: "Contextual Mismatch", icon: "alert-triangle" }
        ],
        radarData: [88, 65, 85, 98, 90, 70],
        experience: [
            {
                role: "Lead ML Architect",
                company: "Global Cloud Services",
                context: "Designed the overarching ML infrastructure for multi-tenant SaaS products with strict data residency compliance.",
                tag: "Enterprise Scale"
            }
        ],
        platform_activity: "Frequent speaker at AWS Re:Invent. Little public code activity.",
        behavioral_signals: "Management feedback notes 'excellent at navigating complex corporate stakeholder matrices'.",
        success_forecast: {
            success_probability_percent: 68.2,
            forecast_insight: "Elevated Risk. Historical data suggests candidates with this profile variance may face challenges in this specific role.",
            risk_level: "High"
        }
    }
];
