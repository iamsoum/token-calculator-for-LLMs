<img width="1859" height="772" alt="image" src="https://github.com/user-attachments/assets/2969ad7e-857c-4cd5-bb84-46181e20d2b6" />

# Token Calculator for LLMs
A practical tool to help you calculate how many tokens you can get from your available budget across popular Large Language Model (LLM) providers including OpenRouter, OpenAI, Anthropic, and more.
## 🎯 Purpose
If you have a rough idea of how much money or tokens you have in your LLM provider accounts, this calculator helps you determine how many tokens worth of usage you can get out of popular LLMs. This is especially useful for:

- Budget planning for LLM projects
- Comparing cost-effectiveness across different models
- Estimating usage limits before hitting account limits
- Making informed decisions about which models to use for specific tasks

## ✨ Features

- **Multi-Provider Support:** Calculate tokens for OpenRouter, OpenAI, Anthropic, and other popular LLM providers
- **Popular Model Coverage:** Includes pricing for widely-used models across different providers
- **Budget-to-Token Conversion:** Input your available budget and get token estimates
- **Cost Comparison:** Compare token costs across different models and providers
- **Easy-to-Use Interface:** Simple and intuitive design for quick calculations
- **Zero Dependencies:** Pure vanilla JavaScript, HTML, and CSS - no build process required
- **Offline Ready:** Works completely offline once downloaded

## 🚀 Getting Started
### Prerequisites

A modern web browser (Chrome, Firefox, Safari, Edge)
No additional software or dependencies required!

### Installation & Usage

1. Clone the repository:
```bash
git clone https://github.com/iamsoum/token-calculator-for-LLMs.git
cd token-calculator-for-LLMs
```

2. Open the calculator:
```bash
# Simply open index.html in your browser
open index.html
# or double-click the index.html file in your file manager
```
No build process, no dependencies, no server required.

## 💡 How to Use

**Enter Budget:** Input your available budget in USD or tokens *(currently only supporting tokens)*
**Get Results:** View how many tokens you can get or how much your token usage will cost

## 🏗️ Supported Providers & Models
OpenAI
- GPT-5
- GPT-4.1
- GPT-o3
- And more...

Anthropic
- Claude 4 Sonnet
- Claude 4.1 Opus

Google

Deepseek

Note: Pricing information is updated regularly but may not reflect real-time changes. Always verify current pricing with your provider.
Please create an issue if you see any outdated pricing.

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch:
```bash
git checkout -b feature/your-feature
```
3. Commit your changes:
```bash
git commit -am 'Add some feature'
```
4. Push to the branch:
```bash
git push origin feature/your-feature
```
5. Create a Pull Request

### Adding New Models
To add support for new models:

1. Update the pricing data in index.js in the array
2. Include the model in the appropriate provider section
3. Test the calculations by opening index.html in your browser
4. Submit a Pull Request with your changes

## 📊 Pricing Data Sources
The pricing information is sourced from:

Official provider documentation
Provider API pricing pages
OpenRouter models pages

*Disclaimer: Pricing information may change without notice. This tool provides estimates based on available data and should not be considered as definitive pricing. Always verify current pricing with your LLM provider.*

## 📄 License
This project is licensed under the MIT License - see the LICENSE file for details.

## 🔮 Roadmap
- Add support for more LLM providers
- Implement dark/light theme toggle
- Mobile-responsive improvements
