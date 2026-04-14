import { Shield, Award, HeadphonesIcon, Wallet } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "Secure Booking",
    description:
      "Your data is protected with industry-leading security standards"
  },
  {
    icon: Award,
    title: "Best Price Guarantee",
    description:
      "Find a better deal? We'll match it and give you an extra discount"
  },
  {
    icon: HeadphonesIcon,
    title: "24/7 Support",
    description:
      "Our dedicated team is available around the clock to assist you"
  },
  {
    icon: Wallet,
    title: "Flexible Payments",
    description: "Multiple payment options with easy cancellation policies"
  }
]

export function Features() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl text-gray-900 mb-4">
            Why Book with LuxeStay
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Experience seamless booking with premium features designed for your
            peace of mind
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="text-center p-6 bg-white rounded-2xl hover:shadow-lg transition-shadow duration-300"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-900 text-white rounded-2xl mb-4">
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-lg mb-2 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
