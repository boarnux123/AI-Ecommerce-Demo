import json, random
with open('products.json') as f:
    products = json.load(f)
def recommend(product_name):
    recommendations = random.sample([p['name'] for p in products if p['name'] != product_name], 2)
    return recommendations
selected = "Smartwatch"
print(f"Customer viewed: {selected}")
print("Recommended products:", recommend(selected))