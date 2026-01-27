import React from 'react';
import { Shield, AlertTriangle, CheckCircle, FileCheck, Info } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';

export function RegulationsPage() {
  return (
    <div className="min-h-screen bg-sage-green/5 py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl sm:text-4xl font-heading font-bold text-forest-green mb-4" data-testid="regulations-page-title">
            Gas Safety Regulations in South Africa
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Understanding the regulations and safety requirements for LPG gas installations
          </p>

          <Card className="mb-8 border-amber-200 bg-amber-50">
            <CardContent className="p-6">
              <div className="flex items-start space-x-3">
                <AlertTriangle className="h-6 w-6 text-amber-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-heading font-bold text-amber-900 mb-2">Important Notice</h3>
                  <p className="text-sm text-amber-800">
                    With the rising cost of electricity in South Africa, more homeowners are switching to gas. However, it's crucial to comply with legal regulations to ensure safety and maintain valid home insurance coverage.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileCheck className="mr-2 h-6 w-6 text-forest-green" />
                Certificate of Conformity (COC)
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                Since 2009, South African law requires all gas installations to have a <strong>Certificate of Conformity</strong> as per the Pressure Equipment Regulations under the Occupational Health and Safety Act 85 of 1993.
              </p>
              
              <div className="bg-sage-green/10 p-4 rounded-lg">
                <h4 className="font-semibold text-forest-green mb-2">What is a COC?</h4>
                <p className="text-sm text-gray-700">
                  A Certificate of Conformity confirms that your gas installation has been professionally inspected, is safe, and is leak-free. This certificate must be issued by an authorized person registered with the <strong>Liquefied Petroleum Gas Safety Association of Southern Africa (LPGAS)</strong>.
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold text-forest-green">Key Points About COCs:</h4>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-forest-green mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Required for all LPG gas installations in homes</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-forest-green mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">The homeowner is responsible for obtaining and keeping the certificate</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-forest-green mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Must be issued by an LPGAS registered installer</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-forest-green mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Required when selling your property - must be provided to the buyer</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-forest-green mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Necessary to keep your home insurance policy valid</span>
                  </li>
                </ul>
              </div>

              <div className="bg-red-50 border border-red-200 p-4 rounded-lg">
                <h4 className="font-semibold text-red-800 mb-2">Insurance Warning</h4>
                <p className="text-sm text-red-700">
                  If your home is damaged due to a faulty gas appliance and you don't have a valid COC from an LPGAS registered installer, your insurance company may reject your claim. This could result in severe financial consequences.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Shield className="mr-2 h-6 w-6 text-forest-green" />
                Installation Regulations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <h3 className="font-semibold text-forest-green mb-4">Minimum Distance Requirements for Gas Bottles:</h3>
              
              <div className="space-y-3 mb-6">
                <div className="flex items-start space-x-3 p-3 bg-gray-50 rounded">
                  <div className="bg-forest-green text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 text-sm font-bold">1m</div>
                  <p className="text-gray-700">Minimum distance sideways from doors and windows</p>
                </div>
                
                <div className="flex items-start space-x-3 p-3 bg-gray-50 rounded">
                  <div className="bg-forest-green text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 text-sm font-bold">2m</div>
                  <p className="text-gray-700">Minimum distance from drains and air vents</p>
                </div>
                
                <div className="flex items-start space-x-3 p-3 bg-gray-50 rounded">
                  <div className="bg-forest-green text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 text-sm font-bold">3m</div>
                  <p className="text-gray-700">Minimum distance below windows (unless protected by non-combustible roof)</p>
                </div>
                
                <div className="flex items-start space-x-3 p-3 bg-gray-50 rounded">
                  <div className="bg-forest-green text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 text-sm font-bold">1m</div>
                  <p className="text-gray-700">Minimum distance from property boundary (unless it's a fire wall)</p>
                </div>
                
                <div className="flex items-start space-x-3 p-3 bg-gray-50 rounded">
                  <div className="bg-forest-green text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 text-sm font-bold">5m</div>
                  <p className="text-gray-700">Minimum sideways distance from electrical points, plug switches, or switchable electric equipment</p>
                </div>
                
                <div className="flex items-start space-x-3 p-3 bg-gray-50 rounded">
                  <div className="bg-forest-green text-white rounded-full w-10 h-8 flex items-center justify-center flex-shrink-0 text-xs font-bold">1.5m</div>
                  <p className="text-gray-700">Light bulbs must be at least 1.5 metres above gas bottles</p>
                </div>
              </div>

              <h3 className="font-semibold text-forest-green mb-4 mt-6">Piping and Connection Requirements:</h3>
              
              <div className="space-y-3">
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-forest-green mr-3 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-700">Only Class 1 or 2 copper pipes, or other approved gas piping may be used (Note: This is NOT the same copper pipe used by plumbers)</p>
                </div>
                
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-forest-green mr-3 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-700">Copper pipes passing through walls must be properly sleeved</p>
                </div>
                
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-forest-green mr-3 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-700">Approved flexible gas hoses must not exceed 2 metres in length</p>
                </div>
                
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-forest-green mr-3 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-700">Flexible hoses may not pass through any partition (wood, drywall, cupboard walls, etc.)</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Info className="mr-2 h-6 w-6 text-forest-green" />
                Appliances Requiring COC
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 mb-4">The following gas installations require a Certificate of Conformity:</p>
              <ul className="space-y-2">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-forest-green rounded-full mr-3"></div>
                  <span className="text-gray-700">Gas stoves and ovens</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-forest-green rounded-full mr-3"></div>
                  <span className="text-gray-700">Gas fires and braais (BBQs)</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-forest-green rounded-full mr-3"></div>
                  <span className="text-gray-700">Gas hot water systems and geysers</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-forest-green rounded-full mr-3"></div>
                  <span className="text-gray-700">Gas heaters</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <AlertTriangle className="mr-2 h-6 w-6 text-forest-green" />
                Safety Best Practices
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-forest-green mb-2">Always Remember:</h4>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-forest-green mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Use only LPGAS registered installers</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-forest-green mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Purchase gas from qualified and verified dealers</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-forest-green mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Use only tested and verified gas products</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-forest-green mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Verify that cylinder seals match the brand of the cylinder</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-forest-green mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Inspect gas appliances before each use</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-forest-green mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">Schedule annual maintenance and service checks with a registered installer</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-red-50 border border-red-200 p-4 rounded-lg">
                  <h4 className="font-semibold text-red-800 mb-2">If You Suspect a Gas Leak:</h4>
                  <ol className="space-y-2 text-sm text-red-700">
                    <li className="flex items-start">
                      <span className="font-bold mr-2">1.</span>
                      <span>Turn off the appliance immediately - do not touch any switches</span>
                    </li>
                    <li className="flex items-start">
                      <span className="font-bold mr-2">2.</span>
                      <span>Shut off the gas supply at the meter control valve</span>
                    </li>
                    <li className="flex items-start">
                      <span className="font-bold mr-2">3.</span>
                      <span>Open all doors and windows to ventilate the area</span>
                    </li>
                    <li className="flex items-start">
                      <span className="font-bold mr-2">4.</span>
                      <span>Do not use the appliance until a registered gas engineer has inspected it</span>
                    </li>
                    <li className="flex items-start">
                      <span className="font-bold mr-2">5.</span>
                      <span>Contact a professional immediately</span>
                    </li>
                  </ol>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-forest-green to-dark-teal text-white">
            <CardContent className="p-8">
              <h3 className="text-2xl font-heading font-bold mb-4">Need Professional Gas Installation or Certification?</h3>
              <p className="mb-6 text-white/90">
                Glory Gas & Accessories works with LPGAS registered installers to ensure your gas installations are safe, compliant, and properly certified.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="https://wa.me/27783651028" target="_blank" rel="noopener noreferrer" className="inline-block">
                  <button className="bg-white text-forest-green px-6 py-3 rounded-lg font-semibold hover:bg-white/90 transition-colors">
                    Contact Us for Installation Services
                  </button>
                </a>
              </div>
            </CardContent>
          </Card>

          <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Disclaimer:</strong> This information is provided for general guidance only. Always consult with LPGAS registered professionals for specific installation requirements and ensure compliance with all current South African regulations.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
