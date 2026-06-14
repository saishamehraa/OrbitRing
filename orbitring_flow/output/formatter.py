def print_report(goal, validation, options, recommendation):
    print("==============================")
    print("ORBITRING FLOW")
    print("==============================\n")
    
    print("GOAL")
    print(f"{goal}\n")
    
    print("VALIDATION")
    print(f"{validation.status_message}\n")
    
    for factor, value in validation.factors.items():
        print(f"{factor}: {value}")
        
    print("\nEstimated Effort Avoided:")
    print(f"{validation.effort_avoided}\n")
    
    print("OPTIONS\n")
    for idx, opt in enumerate(options, 1):
        print(f"[{idx}] {opt.name}")
        
    print("\nCONSEQUENCE ANALYSIS\n")
    for idx, opt in enumerate(options, 1):
        print(f"Option {idx}")
        print(f"Security: {opt.security_score}")
        print(f"Performance: {opt.performance_score}")
        print(f"Cost: {opt.cost_score}\n")
        
    print("DECISION\n")
    print("Recommended:")
    if recommendation.recommended_option:
        print(f"{recommendation.recommended_option.name}\n")
    print("Confidence:")
    print(f"{recommendation.confidence_percentage}%\n")
    
    print("EVIDENCE\n")
    if recommendation.evidence:
        print("Files:")
        for f in recommendation.evidence.files:
            print(f.strip())
        print("\nServices:")
        for s in recommendation.evidence.services:
            print(s.strip())
        print("\nIncidents:")
        for i in recommendation.evidence.incidents:
            print(i.strip())
